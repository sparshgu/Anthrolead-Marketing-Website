import { Component, computed, signal } from '@angular/core';

interface WalkthroughSlide {
  step: number;
  caption: string;
  tag: string;
  headline: string;
  rows: { title: string; sub: string; badge: string }[];
}

@Component({
  selector: 'app-overview',
  standalone: true,
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.css',
})
export class OverviewComponent {
  activeIndex = signal(0);

  slides: WalkthroughSlide[] = [
    {
      step: 1,
      caption: 'Capture leads from Excel, forms, and WhatsApp in one click.',
      tag: 'Lead Capture',
      headline: '248 new leads validated & imported',
      rows: [
        { title: 'Amit Sharma · ABC Pvt. Ltd.', sub: 'Source: Website Demo', badge: 'New' },
        { title: 'Neha Singh · XYZ Solutions', sub: 'Source: Excel Import', badge: 'Assigned' },
      ],
    },
    {
      step: 2,
      caption: 'Schedule follow-ups with automatic reminders before leads go cold.',
      tag: 'Follow-ups',
      headline: 'Zero missed callbacks this week',
      rows: [
        { title: 'Sandeep Rao · Rao Industries', sub: 'Callback at 03:00 PM', badge: 'Due today' },
        { title: 'Anjali Nair · Nair Services', sub: 'WhatsApp follow-up sent', badge: 'Done' },
      ],
    },
    {
      step: 3,
      caption: 'Assign tasks and track every rep’s activity in real time.',
      tag: 'Team Tasks',
      headline: '94% on-time task completion rate',
      rows: [
        { title: 'Send 3-Year Plan quote', sub: 'Owner: Riya · Priority High', badge: 'Active' },
        { title: 'Onboarding call with Yadav Group', sub: 'Owner: Aman · Completed', badge: 'Done' },
      ],
    },
    {
      step: 4,
      caption: 'Watch deals move across stages and export instant reports.',
      tag: 'Analytics',
      headline: '28.5% average conversion rate',
      rows: [
        { title: 'Deepak Yadav · Yadav Group', sub: 'Closed · 3-Year Plan (10 staff)', badge: 'Converted' },
        { title: 'Ritika Shah · Shah Enterprises', sub: 'Closed · Annual Plan', badge: 'Converted' },
      ],
    },
  ];

  currentSlide = computed(() => this.slides[this.activeIndex()]);

  points = [
    'Centralize all your contacts and leads in one calm workspace',
    'Track every follow-up, call, and WhatsApp interaction automatically',
    'Assign tasks and get real-time reports without chasing spreadsheets',
  ];

  prevSlide(): void {
    this.activeIndex.update((i) => (i === 0 ? this.slides.length - 1 : i - 1));
  }

  nextSlide(): void {
    this.activeIndex.update((i) => (i + 1) % this.slides.length);
  }
}
