import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SocialLinksComponent } from '../social-links/social-links.component';

@Component({
  selector: 'app-get-started',
  standalone: true,
  imports: [FormsModule, RouterLink, SocialLinksComponent],
  templateUrl: './get-started.component.html',
  styleUrl: './get-started.component.css',
})
export class GetStartedComponent {
  name = '';
  email = '';
  phone = '';
  submitted = signal(false);

  contactItems = [
    { label: 'www.anthrolead.in', href: 'https://www.anthrolead.in', external: true },
    { label: 'anthrolead@gmail.com', href: 'mailto:anthrolead@gmail.com', external: false },
    { label: '+91 70117 91093', href: 'tel:+917011791093', external: false },
    { label: '+91 99718 93947', href: 'tel:+919971893947', external: false },
    { label: '+91 99567 24004', href: 'tel:+919956724004', external: false },
    { label: 'Noida, Uttar Pradesh, India', href: '', external: false },
  ];

  onSubmit(): void {
    if (!this.name.trim() || !this.email.trim() || !this.phone.trim()) {
      return;
    }
    this.submitted.set(true);
  }
}
