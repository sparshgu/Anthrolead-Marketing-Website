import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Plan {
  name: string;
  price: string;
  period: string;
  desc: string;
  ctaLabel: string;
  colorVar: string;
  popular?: boolean;
  icon: 'calendar' | 'calendar-clock' | 'diamond';
}

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.css',
})
export class PricingComponent {
  plans: Plan[] = [
    {
      name: 'Annual Plan',
      price: '₹1,549',
      period: 'Per Staff / Year',
      desc: 'Perfect for small businesses getting started.',
      ctaLabel: 'Billed Annually',
      colorVar: '--stage-contacted',
      icon: 'calendar',
    },
    {
      name: '3-Year Plan',
      price: '₹2,999',
      period: 'Per Staff / 3 Years',
      desc: 'Best value for growing companies.',
      ctaLabel: 'Billed Once Every 3 Years',
      colorVar: '--accent',
      popular: true,
      icon: 'calendar-clock',
    },
    {
      name: 'Lifetime Plan',
      price: '₹7,500',
      period: 'Per Staff / Lifetime',
      desc: 'One-time payment for lifetime access.',
      ctaLabel: 'One-Time Payment',
      colorVar: '--stage-qualified',
      icon: 'diamond',
    },
  ];

  included = [
    'Lead Management',
    'Contact Management',
    'Task Management',
    'Reports & Analytics',
    'WhatsApp Integration',
    'Team Access',
    'Mobile & Desktop Access',
    'Import & Export',
    'Secure Cloud Backup',
    'Free Updates',
  ];

  examplePricing = [
    { label: '10 Staff (Annual)', value: '₹15,490', colorVar: '--stage-contacted' },
    { label: '10 Staff (3 Years)', value: '₹29,990', colorVar: '--accent' },
    { label: '10 Staff (Lifetime)', value: '₹75,000', colorVar: '--stage-qualified' },
  ];
}
