import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AuthService } from './pages/authentication/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Frontend');

  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  constructor() {
    const hash = window.location.hash.slice(1);
    const params = new URLSearchParams(hash);
    const ssoPayload = params.get('sso');
    if (!ssoPayload) return;

    try {
      const base64 = ssoPayload.replace(/-/g, '+').replace(/_/g, '/');
      const authData = JSON.parse(decodeURIComponent(Array.from(atob(base64), (char) =>
        `%${char.charCodeAt(0).toString(16).padStart(2, '0')}`
      ).join('')));
      if (authData?.token && authData?.refreshToken && authData?.user) {
        this.auth.storeAuthData(authData);
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        void this.router.navigateByUrl('/dashboard');
      }
    } catch (error) {
      console.error('Could not finish LeedsWebapp sign-in:', error);
    }
  }
}
