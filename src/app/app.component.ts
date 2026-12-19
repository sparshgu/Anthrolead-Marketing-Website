import { Component, OnDestroy, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { CRM_LOGIN_URL } from './core/config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  styleUrl: './app.component.css',
  template: `
    <app-header />
    <router-outlet />
    <app-footer />

    @if (showLoginPrompt()) {
      <div class="login-prompt-backdrop" role="presentation" (click)="closeLoginPrompt()">
        <section class="login-prompt" role="dialog" aria-modal="true" aria-labelledby="login-prompt-title" (click)="$event.stopPropagation()">
          <button class="prompt-close" type="button" aria-label="Close login reminder" (click)="closeLoginPrompt()">×</button>
          <div class="prompt-icon" aria-hidden="true">
            <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4.5" y="10.5" width="15" height="10" rx="2.2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>
          </div>
          <span class="prompt-eyebrow">A quick reminder</span>
          <h2 id="login-prompt-title">Ready to manage your leads?</h2>
          <p>Log in to your Anthrolead workspace and keep every opportunity moving forward.</p>
          <div class="prompt-actions">
            <a [href]="loginUrl" class="btn btn-primary" (click)="closeLoginPrompt()">Login Now <span aria-hidden="true">→</span></a>
            <button type="button" class="prompt-later" (click)="closeLoginPrompt()">Maybe later</button>
          </div>
        </section>
      </div>
    }
  `,
})
export class AppComponent implements OnDestroy {
  readonly loginUrl = CRM_LOGIN_URL;
  showLoginPrompt = signal(false);
  private readonly promptTimer: ReturnType<typeof setTimeout>;

  constructor(private readonly router: Router) {
    this.promptTimer = setTimeout(() => {
      if (this.router.url !== '/login') {
        this.showLoginPrompt.set(true);
      }
    }, 20_000);
  }

  closeLoginPrompt(): void {
    this.showLoginPrompt.set(false);
  }

  ngOnDestroy(): void {
    clearTimeout(this.promptTimer);
  }
}
