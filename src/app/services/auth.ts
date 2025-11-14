import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { LoginData } from '../models/login.model';
import { Auth } from '../constants/api.contants';
import { ApiService } from './api';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
private api = inject(ApiService);
  private router = inject(Router);

  private readonly TOKEN_KEY = 'admin_token';
  private readonly USER_KEY = 'admin_user';


  /**
   * Call real login API
   */
  login(email: string, password: string): Observable<LoginData> {
    const body = { email, password };
    return this.api.post<LoginData>(Auth.login, body).pipe(
      tap((res) => {
        localStorage.setItem(this.TOKEN_KEY, res.access_token);
        localStorage.setItem(this.USER_KEY, JSON.stringify(res));
      })
    );
  }

  /**
   * Logout user
   */
  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.router.navigate(['/login']);
  }

  /**
   * Check login status
   */
  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  /**
   * Get stored user (optional)
   */
  getUser() {
    const user = localStorage.getItem(this.USER_KEY);
    return user ? JSON.parse(user) : null;
  }
}
