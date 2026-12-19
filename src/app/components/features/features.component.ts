import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type MiniTab = 'kanban' | 'reports' | 'import';

interface ChecklistRow {
  label: string;
  value: string;
}

interface TimelineStage {
  label: string;
  days: number;
  tone: 'light' | 'mint' | 'lime';
}

interface KanbanCol {
  label: string;
  count: number;
  color: string;
  leads: { name: string; company: string }[];
}

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './features.component.html',
  styleUrl: './features.component.css',
})
export class FeaturesComponent implements AfterViewInit, OnDestroy {
  @ViewChild('checklistRef') checklistRef?: ElementRef<HTMLElement>;
  @ViewChild('timelineRef') timelineRef?: ElementRef<HTMLElement>;

  checklistInView = signal(false);
  timelineInView = signal(false);
  activeMiniTab = signal<MiniTab>('kanban');

  private observer?: IntersectionObserver;

  readonly digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  readonly odometerDigits = [9, 8];
  readonly digitHeight = 44;

  checklistRows: ChecklistRow[] = [
    { label: 'Website & WhatsApp sync', value: 'Instant' },
    { label: 'Auto-assign to sales rep', value: 'Active' },
    { label: '5-stage pipeline tracking', value: 'Live' },
    { label: 'Notes, docs & call logs', value: '360° view' },
  ];

  timelineStages: TimelineStage[] = [
    { label: 'New', days: 2, tone: 'light' },
    { label: 'Contacted', days: 3, tone: 'mint' },
    { label: 'Follow Up', days: 4, tone: 'lime' },
    { label: 'Qualified', days: 3, tone: 'mint' },
    { label: 'Converted', days: 2, tone: 'light' },
  ];
  readonly totalDays = 14;
  readonly dayTicks = [0, 2, 4, 6, 8, 10, 12, 14];

  kanbanColumns: KanbanCol[] = [
    {
      label: 'New',
      count: 120,
      color: '#16a34a',
      leads: [
        { name: 'Amit Sharma', company: 'ABC Pvt. Ltd.' },
        { name: 'Neha Singh', company: 'XYZ Solutions' },
      ],
    },
    {
      label: 'Follow Up',
      count: 60,
      color: '#f59e0b',
      leads: [
        { name: 'Sandeep Rao', company: 'Rao Industries' },
        { name: 'Anjali Nair', company: 'Nair Services' },
      ],
    },
    {
      label: 'Converted',
      count: 30,
      color: '#143b29',
      leads: [
        { name: 'Deepak Yadav', company: 'Yadav Group' },
        { name: 'Ritika Shah', company: 'Shah Enterprises' },
      ],
    },
  ];

  reportSources = [
    { label: 'Website Demo Form', pct: 42 },
    { label: 'WhatsApp Inquiries', pct: 31 },
    { label: 'Partner Referrals', pct: 18 },
    { label: 'Excel Bulk Import', pct: 9 },
  ];

  importRows = [
    { name: 'Vikram Joshi', phone: '+91 98112 44091', status: 'Valid' },
    { name: 'Meera Kulkarni', phone: '+91 97654 22108', status: 'Valid' },
    { name: 'Arjun Desai', phone: '+91 99201 77834', status: 'Valid' },
  ];

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.checklistInView.set(true);
      this.timelineInView.set(true);
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (entry.target === this.checklistRef?.nativeElement) {
            this.checklistInView.set(true);
            this.observer?.unobserve(entry.target);
          }
          if (entry.target === this.timelineRef?.nativeElement) {
            this.timelineInView.set(true);
            this.observer?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.25 }
    );

    if (this.checklistRef) this.observer.observe(this.checklistRef.nativeElement);
    if (this.timelineRef) this.observer.observe(this.timelineRef.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  setMiniTab(tab: MiniTab): void {
    this.activeMiniTab.set(tab);
  }

  getStageDelay(index: number): string {
    const start = this.timelineStages
      .slice(0, index)
      .reduce((sum, s) => sum + s.days, 0);
    return `${(0.3 + (start / this.totalDays) * 0.9).toFixed(2)}s`;
  }
}
