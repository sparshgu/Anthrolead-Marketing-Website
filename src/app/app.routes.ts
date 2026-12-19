import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then((m) => m.LoginComponent),
    title: 'Login — Anthrolead',
  },
  {
    path: 'pricing',
    loadComponent: () => import('./pages/pricing/pricing.component').then((m) => m.PricingComponent),
    title: 'Pricing — Anthrolead',
  },
  {
    path: 'demo',
    loadComponent: () => import('./pages/demo/demo.component').then((m) => m.DemoComponent),
    title: 'Book a Free Demo — Anthrolead',
  },
  { path: '**', redirectTo: '' },
];
