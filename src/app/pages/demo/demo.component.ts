import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SocialLinksComponent } from '../../components/social-links/social-links.component';

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [FormsModule, RouterLink, SocialLinksComponent],
  templateUrl: './demo.component.html',
  styleUrl: './demo.component.css',
})
export class DemoComponent {
  name = '';
  company = '';
  email = '';
  phone = '';
  teamSize = '';
  preferredDate = '';
  preferredTime = 'Morning (10 AM – 1 PM)';
  notes = '';

  errorMsg = signal('');
  submitted = signal(false);
  whatsappHref = signal('#');
  mailtoHref = signal('#');

  readonly minDate: string;

  highlights = [
    'A live walkthrough of the pipeline, follow-ups, tasks and reports',
    'Help importing your Excel leads',
    'Pricing for your team (minimum 10 staff licenses)',
    'Prefer to try it first? Ask us about the 7-day free trial',
  ];

  videos = [
    {
      title: 'CRM Basics, Part 1',
      meta: 'YouTube · Odoo',
      url: 'https://www.youtube.com/watch?v=3sBjQKFcRWs',
    },
    {
      title: 'HubSpot CRM tutorial: the first things to set up',
      meta: 'YouTube · HubSpot walkthrough',
      url: 'https://www.youtube.com/watch?v=BTQYuYB0DSg',
    },
    {
      title: 'Pipedrive CRM tutorial for beginners',
      meta: 'YouTube · Pipedrive walkthrough',
      url: 'https://www.youtube.com/watch?v=Sg3wy9gdfAw',
    },
  ];

  steps = [
    {
      num: '1',
      title: 'Request',
      desc: 'Fill in the form and send it to us on WhatsApp or email.',
    },
    {
      num: '2',
      title: 'Confirm',
      desc: 'We contact you to confirm a time that works for your team.',
    },
    {
      num: '3',
      title: 'See it live',
      desc: 'We walk through leads, follow-ups, tasks, reports and Excel import.',
    },
  ];

  constructor() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.minDate = tomorrow.toISOString().slice(0, 10);
  }

  onSubmit(): void {
    this.submitted.set(false);
    this.errorMsg.set('');

    const cleanName = this.name.trim();
    const cleanEmail = this.email.trim();
    const cleanPhone = this.phone.trim();
    const cleanCompany = this.company.trim();
    const cleanNotes = this.notes.trim();

    if (cleanName.length < 2) {
      this.errorMsg.set('Please enter your name.');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) {
      this.errorMsg.set('Please enter a valid work email.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 10) {
      this.errorMsg.set('Please enter a 10-digit phone number.');
      return;
    }
    if (!this.teamSize) {
      this.errorMsg.set('Please select your team size.');
      return;
    }

    const message =
      `Hi Anthrolead team, I’d like to book a free demo.\n` +
      `Name: ${cleanName}\n` +
      `Company: ${cleanCompany || '-'}\n` +
      `Email: ${cleanEmail}\n` +
      `Phone: ${cleanPhone}\n` +
      `Team size: ${this.teamSize}\n` +
      `Preferred: ${this.preferredDate || 'any day'}, ${this.preferredTime}\n` +
      `Notes: ${cleanNotes || '-'}`;

    this.whatsappHref.set(`https://wa.me/919956724004?text=${encodeURIComponent(message)}`);
    this.mailtoHref.set(
      `mailto:anthrolead@gmail.com?subject=${encodeURIComponent(`Book a demo – ${cleanName}`)}&body=${encodeURIComponent(message)}`
    );
    this.submitted.set(true);
  }
}
