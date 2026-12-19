import { Component } from '@angular/core';

@Component({
  selector: 'app-why-choose',
  standalone: true,
  templateUrl: './why-choose.component.html',
  styleUrl: './why-choose.component.css',
})
export class WhyChooseComponent {
  reasons = [
    {
      title: 'Easy to Use',
      desc: 'User-friendly interface for faster adoption.',
    },
    {
      title: 'All-in-One Solution',
      desc: 'Manage leads, contacts, tasks and more in one place.',
    },
    {
      title: 'Boost Productivity',
      desc: 'Automate workflows and save valuable time.',
    },
    {
      title: 'Data Security',
      desc: 'Your data is safe with enterprise-grade security.',
    },
    {
      title: 'Always Here for You',
      desc: 'Get expert support whenever you need it.',
    },
    {
      title: 'Built for Growth',
      desc: 'Scales with your business today and tomorrow.',
    },
  ];

  stackGroups = [
    {
      label: 'Lead Channels',
      tags: ['WhatsApp Business', 'Web Forms', 'Excel & CSV', 'Click-to-Call', 'Email Sync'],
    },
    {
      label: 'Workflow & Team',
      tags: ['Follow-up Alerts', 'Auto Assignment', 'Task Priorities', 'Activity Logs', 'Custom Stages'],
    },
    {
      label: 'Access & Security',
      tags: ['Desktop Web', 'Mobile Access', 'Role-Based Access', 'Cloud Backup', 'PDF & Excel Export'],
    },
  ];
}
