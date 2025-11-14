import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
})
export class Login {
  username = '';
  password = '';
  error = '';
  private auth: AuthService = inject(AuthService);
  private router: Router = inject(Router);

  submit() {
    this.error = '';
    this.auth.login(this.username.trim(), this.password.trim()).subscribe({
      next: () => this.router.navigate(['/list']),
      error: (err) => alert(err.message),
    });
  }
}
