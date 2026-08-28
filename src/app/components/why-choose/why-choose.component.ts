import { Component } from '@angular/core';

@Component({
  selector: 'app-why-choose',
  standalone: true,
  templateUrl: './why-choose.component.html',
  styleUrl: './why-choose.component.css',
})
export class WhyChooseComponent {
  reasons = [
    { title: 'Easy to use', desc: 'A friendly interface your team adopts on day one, no training deck required.' },
    { title: 'All-in-one solution', desc: 'Leads, contacts, tasks, and reports live in one place — not five different tabs.' },
    { title: 'Boost productivity', desc: 'Automated follow-ups and reminders mean fewer things fall through the cracks.' },
    { title: 'Data security', desc: 'Your customer data is protected with enterprise-grade security, always.' },
    { title: 'Always here for you', desc: 'Get expert support whenever you need it — not just during business hours.' },
    { title: 'Built for growth', desc: 'Scales with your business, whether you have 5 leads a week or 5,000.' },
  ];
}
