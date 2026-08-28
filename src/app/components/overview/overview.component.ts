import { Component } from '@angular/core';

@Component({
  selector: 'app-overview',
  standalone: true,
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.css',
})
export class OverviewComponent {
  points = [
    'Centralize every contact and lead in one place',
    'Track every follow-up and interaction automatically',
    'Assign tasks and keep your team accountable',
    'Get real-time reports and actionable insights',
    'Access your pipeline from anywhere, anytime',
  ];

  breakdown = [
    { label: 'New', value: 14, colorVar: '--stage-new' },
    { label: 'Contacted', value: 26, colorVar: '--stage-contacted' },
    { label: 'Follow Up', value: 23, colorVar: '--stage-followup' },
    { label: 'Qualified', value: 23, colorVar: '--stage-qualified' },
    { label: 'Converted', value: 14, colorVar: '--stage-converted' },
  ];

  getOffset(index: number): number {
    return this.breakdown.slice(0, index).reduce((sum, s) => sum + s.value, 0);
  }
}
