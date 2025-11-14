import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from '../../services/data';
import { RowItem } from '../../models/row.model';
import Papa from 'papaparse';
import { ApiService } from '../../services/api';
import { CsvList } from '../../constants/api.contants';
import { ApiData } from '../../models/list.model';
import { CallRecord } from '../../models/list.model';

@Component({
  selector: 'app-list',
  imports: [CommonModule],
  templateUrl: './list.html',
})
export class List implements OnInit {
  private api = inject(ApiService);

  rows: RowItem[] = [];
  headers: string[] = [];
  records: CallRecord[] = [];
  message = '';

  private dataSvc: DataService = inject(DataService);
  private router: Router = inject(Router);

  ngOnInit() {
    this.dataSvc.rows$.subscribe((r) => {
      this.rows = r;
      this.headers = r.length
        ? Object.keys(r[0]).filter((k) => k !== 'id')
        : [];
    });
  }

  onFileChange(event: Event) {
    this.message = '';
    const input = event.target as HTMLInputElement;
    if (!input.files || !input.files.length) return;

    const file = input.files[0];
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const data = results.data as RowItem[];
        // Optionally validate
        if (!data.length) {
          this.message = 'CSV is empty or invalid';
          return;
        }
        // Add to dataService (it will append)
        this.dataSvc.addRows(data);
        this.message = `Imported ${data.length} rows`;
        // reset file input
        input.value = '';
      },
      error: (err) => {
        console.error(err);
        this.message = 'Error parsing CSV';
      },
    });
  }

  viewDetail(id: string) {
    this.router.navigate(['/detail', id]);
  }

  clearAll() {
    if (confirm('Clear all imported rows?')) {
      this.dataSvc.clear();
    }
  }

  getList() {
    const payload = {
      limit: 10,
      page: 1,
      filters: [],
      keyword: '',
      sort: [],
    };
    this.api.post<ApiData>(CsvList.list, payload).subscribe((res) => {
      this.records = res.records;
    });
  }
}
