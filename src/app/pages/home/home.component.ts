import { Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { OverviewComponent } from '../../components/overview/overview.component';
import { FeaturesComponent } from '../../components/features/features.component';
import { WhyChooseComponent } from '../../components/why-choose/why-choose.component';
import { GetStartedComponent } from '../../components/get-started/get-started.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    OverviewComponent,
    FeaturesComponent,
    WhyChooseComponent,
    GetStartedComponent,
  ],
  template: `
    <main>
      <app-hero />
      <app-overview />
      <app-features />
      <app-why-choose />
      <app-get-started />
    </main>
  `,
})
export class HomeComponent {}
