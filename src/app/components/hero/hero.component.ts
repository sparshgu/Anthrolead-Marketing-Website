import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type StageFilter = 'All' | 'New' | 'Follow Up' | 'Converted';

interface KpiCard {
  label: string;
  value: string;
  delta: string;
}

interface PipelineLead {
  initials: string;
  name: string;
  company: string;
  stage: Exclude<StageFilter, 'All'>;
  value: string;
  badgeBg: string;
}

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  activeStage = signal<StageFilter>('All');
  filters: StageFilter[] = ['All', 'New', 'Follow Up', 'Converted'];

  previewKpis: KpiCard[] = [
    { label: 'Total contacts', value: '2,436', delta: '+12%' },
    { label: 'New leads', value: '342', delta: '+8%' },
    { label: 'In progress', value: '1,124', delta: '+15%' },
  ];

  allLeads: PipelineLead[] = [
    { initials: 'AS', name: 'Amit Sharma', company: 'ABC Pvt. Ltd.', stage: 'New', value: '₹45,000', badgeBg: '#16a34a' },
    { initials: 'NS', name: 'Neha Singh', company: 'XYZ Solutions', stage: 'New', value: '₹29,990', badgeBg: '#16a34a' },
    { initials: 'SR', name: 'Sandeep Rao', company: 'Rao Industries', stage: 'Follow Up', value: '₹75,000', badgeBg: '#f59e0b' },
    { initials: 'AN', name: 'Anjali Nair', company: 'Nair Services', stage: 'Follow Up', value: '₹32,000', badgeBg: '#f59e0b' },
    { initials: 'DY', name: 'Deepak Yadav', company: 'Yadav Group', stage: 'Converted', value: '₹59,980', badgeBg: '#143b29' },
    { initials: 'RS', name: 'Ritika Shah', company: 'Shah Enterprises', stage: 'Converted', value: '₹15,490', badgeBg: '#143b29' },
  ];

  visibleLeads = computed(() => {
    const stage = this.activeStage();
    if (stage === 'All') {
      return this.allLeads.slice(0, 4);
    }
    return this.allLeads.filter((lead) => lead.stage === stage);
  });

  summaryStats = [
    { value: '2,436', label: 'Total contacts', accent: '#16a34a' },
    { value: '342', label: 'New leads', accent: '#22c55e' },
    { value: '1,124', label: 'In progress', accent: '#f59e0b' },
    { value: '970', label: 'Converted', accent: '#143b29' },
    { value: '18', label: 'Overdue tasks', accent: '#0d9488' },
  ];

  trustedTeams = [
    'Rao Industries',
    'Yadav Group',
    'Mehta & Co.',
    'Shah Enterprises',
    'Malhotra Pvt. Ltd.',
    'Nair Services',
  ];

  setFilter(stage: StageFilter): void {
    this.activeStage.set(stage);
  }
}
