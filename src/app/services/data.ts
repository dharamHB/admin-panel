import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { RowItem } from '../models/row.model';
import { v4 as uuidv4 } from 'uuid';
@Injectable({
  providedIn: 'root',
})
export class DataService {
  private STORAGE_KEY = 'imported_rows_v1';
  private rowsSubject = new BehaviorSubject<RowItem[]>(this.loadFromStorage());
  rows$ = this.rowsSubject.asObservable();

  get rows(): RowItem[] {
    return this.rowsSubject.value;
  }

  setRows(rows: RowItem[]) {
    this.rowsSubject.next(rows);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(rows));
  }

  addRows(rows: Partial<RowItem>[]) {
    const mapped: RowItem[] = rows.map(r => ({ id: uuidv4(), ...r }));
    this.setRows([...this.rows, ...mapped]);
  }

  getRowById(id: string): RowItem | undefined {
    return this.rows.find(r => r.id === id);
  }

  clear() {
    this.setRows([]);
  }

  private loadFromStorage(): RowItem[] {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  }
}
