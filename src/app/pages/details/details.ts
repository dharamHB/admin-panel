import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DataService } from '../../services/data';
import { RowItem } from '../../models/row.model';
@Component({
  selector: 'app-details',
  imports: [CommonModule,RouterLink],
  templateUrl: './details.html',
})
export class Details implements OnInit {
   row?: RowItem;
  headers: string[] = [];

  private route: ActivatedRoute = inject(ActivatedRoute);
  private dataSvc: DataService = inject(DataService);
  private router: Router = inject(Router);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.row = this.dataSvc.getRowById(id);
    if (!this.row) {
      alert('Row not found');
      this.router.navigate(['/list']);
      return;
    }
    this.headers = Object.keys(this.row).filter(k => k !== 'id');
  }
}
