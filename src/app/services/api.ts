import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../environments/environment';

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiUrl;

  // GET
  get<T>(endpoint: string): Observable<T> {
    return this.http.get<ApiResponse<T>>(`${this.baseUrl}/${endpoint}`).pipe(
      map(res => res.data),
      catchError(err => { throw this.formatError(err); })
    );
  }

  // POST
  post<T>(endpoint: string, body: any): Observable<T> {
    return this.http.post<ApiResponse<T>>(`${this.baseUrl}/${endpoint}`, body).pipe(
      map(res => res.data),
      catchError(err => { throw this.formatError(err); })
    );
  }

  // PUT
  put<T>(endpoint: string, body: any): Observable<T> {
    return this.http.put<ApiResponse<T>>(`${this.baseUrl}/${endpoint}`, body).pipe(
      map(res => res.data),
      catchError(err => { throw this.formatError(err); })
    );
  }

  // DELETE
  delete<T>(endpoint: string): Observable<T> {
    return this.http.delete<ApiResponse<T>>(`${this.baseUrl}/${endpoint}`).pipe(
      map(res => res.data),
      catchError(err => { throw this.formatError(err); })
    );
  }

  // Extract custom API error message
  private formatError(error: any): Error {
    const message =
      error?.error?.message ||
      error?.message ||
      'Something went wrong. Try again.';

    return new Error(message);
  }
}
