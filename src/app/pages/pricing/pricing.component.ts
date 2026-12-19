import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Plan {
  name: string;
  unitPrice: number;
  price: string;
  period: string;
  desc: string;
  billingNote: string;
  effectiveNote: string;
  badge?: string;
  popular?: boolean;
}

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.css',
})
export class PricingComponent {
  readonly minStaff = 10;
  staffCount = signal(10);
  presets = [10, 25, 50, 100];

  plans: Plan[] = [
    {
      name: 'Annual Plan',
      unitPrice: 1549,
      price: '₹1,549',
      period: '/ staff / year',
      desc: 'Perfect for small businesses getting started.',
      billingNote: 'Billed annually',
      effectiveNote: 'Effective ₹129 / staff / month',
    },
    {
      name: '3-Year Plan',
      unitPrice: 2999,
      price: '₹2,999',
      period: '/ staff / 3 years',
      desc: 'Best value for growing companies.',
      billingNote: 'Billed once every 3 years',
      effectiveNote: 'Effective ₹83 / staff / month',
      badge: 'Most popular · Save 35%',
      popular: true,
    },
    {
      name: 'Lifetime Plan',
      unitPrice: 7500,
      price: '₹7,500',
      period: '/ staff / lifetime',
      desc: 'One-time payment for lifetime access.',
      billingNote: 'One-time payment',
      effectiveNote: 'Zero recurring renewal fees',
    },
  ];

  included = [
    'Lead Management',
    'Reports and Analytics',
    'Contact Management',
    'WhatsApp Integration',
    'Task Management',
    'Team Access',
    'Mobile and Desktop Access',
    'Import and Export',
    'Secure Cloud Backup',
    'Free Updates',
  ];

  setStaff(count: number): void {
    this.staffCount.set(Math.max(this.minStaff, count));
  }

  decrement(): void {
    this.setStaff(this.staffCount() - 5);
  }

  increment(): void {
    this.setStaff(this.staffCount() + 5);
  }

  formatTotal(unitPrice: number): string {
    return '₹' + (unitPrice * this.staffCount()).toLocaleString('en-IN');
  }
}
