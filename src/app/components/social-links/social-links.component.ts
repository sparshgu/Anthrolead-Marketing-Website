import { Component, input } from '@angular/core';
import { SOCIAL_LINKS } from '../../core/config';

@Component({
  selector: 'app-social-links',
  standalone: true,
  template: `
    <div class="social-row" [class.with-labels]="showLabels()" aria-label="Anthrolead social channels">
      @for (item of links; track item.id) {
        <a
          class="social-link"
          [href]="item.href"
          target="_blank"
          rel="noopener noreferrer"
          [attr.aria-label]="item.label"
          [attr.title]="item.label"
        >
          @switch (item.id) {
            @case ('instagram') {
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            }
            @case ('whatsapp') {
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.9-1.3A9.5 9.5 0 1 0 12 2.5Z" />
                <path d="M9.4 8.8c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.1 3.1 1.3 3.3c.2.2 2.2 3.4 5.4 4.7 2.7 1.1 3.2.9 3.8.8.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.7-.4s-1.9-.9-2.2-1c-.3-.1-.5-.2-.7.2-.2.4-.8 1-1 1.2-.2.2-.4.2-.7 0-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7.2-.2.3-.4.5-.6.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6-.1-.2-.6-1.6-.9-2.1Z" fill="currentColor" stroke="none" />
              </svg>
            }
            @case ('youtube') {
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="5" width="20" height="14" rx="4.2" />
                <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
              </svg>
            }
            @case ('linkedin') {
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2.5" y="2.5" width="19" height="19" rx="4" />
                <path d="M7.5 10.5v6" />
                <circle cx="7.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
                <path d="M11.5 16.5v-6" />
                <path d="M11.5 12.6a2.5 2.5 0 0 1 5 0v3.9" />
              </svg>
            }
          }
          @if (showLabels()) {
            <span>{{ item.label }}</span>
          }
        </a>
      }
    </div>
  `,
  styles: [`
    .social-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .social-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 38px;
      height: 38px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.06);
      color: var(--white);
      font-size: 13.5px;
      font-weight: 500;
      transition: transform 0.16s ease, border-color 0.16s ease, background 0.16s ease, color 0.16s ease;
    }

    .social-row.with-labels {
      justify-content: center;
    }

    .social-row.with-labels .social-link {
      width: auto;
      height: auto;
      padding: 10px 16px;
    }

    .social-link:hover {
      transform: translateY(-2px);
      border-color: var(--lime);
      background: rgba(163, 230, 126, 0.16);
      color: var(--lime);
    }

    @media (max-width: 520px) {
      .social-row.with-labels .social-link {
        flex: 1 1 calc(50% - 10px);
        justify-content: center;
      }
    }
  `],
})
export class SocialLinksComponent {
  showLabels = input(false);
  links = SOCIAL_LINKS;
}
