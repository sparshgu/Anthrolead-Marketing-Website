import { Component } from '@angular/core';

interface Stage {
  label: string;
  count: number;
  colorVar: string;
}

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  stages: Stage[] = [
    { label: 'New', count: 120, colorVar: '--stage-new' },
    { label: 'Contacted', count: 80, colorVar: '--stage-contacted' },
    { label: 'Follow Up', count: 60, colorVar: '--stage-followup' },
    { label: 'Qualified', count: 40, colorVar: '--stage-qualified' },
    { label: 'Converted', count: 30, colorVar: '--stage-converted' },
  ];

  stats = [
    { value: '2,436', label: 'Total contacts' },
    { value: '970', label: 'Converted' },
    { value: '28.5%', label: 'Conversion rate' },
  ];
}
