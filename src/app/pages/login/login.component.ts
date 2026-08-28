import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../../core/config';

interface LoginResponse {
  accessToken: string;
  user: { Id: number; Username: string; Role: string };
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  email = '';
  password = '';
  rememberMe = true;
  showPassword = signal(false);
  loading = signal(false);
  errorMessage = signal('');

  features = [
    { icon: 'leads', label: 'Lead Management' },
    { icon: 'reports', label: 'Reports & Analytics' },
    { icon: 'tasks', label: 'Task & Activity' },
    { icon: 'shield', label: 'Secure & Reliable' },
    { icon: 'team', label: 'Team Collaboration' },
    { icon: 'device', label: 'Anywhere Access' },
  ];

  constructor(private http: HttpClient) {}

  togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  onSubmit(): void {
    if (!this.email || !this.password) {
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    // The backend's usp_Users_GetByUsername proc looks users up by
    // username; we pass the email in that slot for now since this UI
    // collects email. Swap to a dedicated GetByEmail proc if the two
    // ever need to diverge.
    this.http
      .post<LoginResponse>(`${API_BASE_URL}/auth/login`, {
        username: this.email,
        password: this.password,
      })
      .subscribe({
        next: () => {
          this.loading.set(false);
          // TODO: redirect into the actual CRM app once it exists, and
          // store accessToken (e.g. in an auth service backed by a
          // signal + sessionStorage/localStorage depending on rememberMe).
        },
        error: (err) => {
          this.loading.set(false);
          this.errorMessage.set(
            err.status === 401
              ? 'Incorrect email or password.'
              : "Couldn't reach the server. Please try again.",
          );
        },
      });
  }
}
