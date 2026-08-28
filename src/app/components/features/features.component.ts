import { Component } from '@angular/core';

interface Feature {
  icon: string;
  title: string;
  desc: string;
  points: string[];
  image: string;
  imageAlt: string;
}

@Component({
  selector: 'app-features',
  standalone: true,
  templateUrl: './features.component.html',
  styleUrl: './features.component.css',
})
export class FeaturesComponent {
  features: Feature[] = [
    {
      icon: 'leads',
      title: 'Lead management',
      desc: 'Capture leads from every source and move them through a structured pipeline.',
      points: ['Add leads manually or import in bulk', 'Customizable pipeline stages', 'Assign leads to team members'],
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85',
      imageAlt: 'Sales team reviewing leads together',
    },
    {
      icon: 'bell',
      title: 'Follow-up automation',
      desc: "Never miss a follow-up with reminders that fire before a lead goes cold.",
      points: ['Set next follow-up date & time', 'Automated reminders & notifications', 'Overdue follow-ups at a glance'],
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1000&q=85',
      imageAlt: 'Team member working with follow-up tasks',
    },
    {
      icon: 'contact',
      title: 'Contact & customer management',
      desc: 'Every contact, company, and interaction stored in one 360° view.',
      points: ['Custom fields & tags', 'Call, email & WhatsApp integration', 'Documents & attachments'],
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=85',
      imageAlt: 'Colleagues connecting during a customer meeting',
    },
    {
      icon: 'tasks',
      title: 'Task & team management',
      desc: 'Assign work, set priorities, and see exactly where your team stands.',
      points: ['Create & assign tasks', 'Due dates & priorities', 'Team performance dashboard'],
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=85',
      imageAlt: 'Team planning tasks around a table',
    },
    {
      icon: 'reports',
      title: 'Reports & analytics',
      desc: 'Real-time, exportable reports so decisions are based on data, not guesses.',
      points: ['Leads by status & source', 'Conversion rate tracking', 'Export to Excel or PDF'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85',
      imageAlt: 'Analytics dashboard on a laptop screen',
    },
    {
      icon: 'import',
      title: 'Bulk import & export',
      desc: 'Bring your existing contact lists in, or take your data out, in one click.',
      points: ['Excel template provided', 'Validate & preview before import', 'Secure, error-free imports'],
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1000&q=85',
      imageAlt: 'Professional working with customer data',
    },
    {
      icon: 'integrations',
      title: 'Integrations & access',
      desc: 'Work from your desktop or your pocket, with the tools you already use.',
      points: ['WhatsApp & email integration', 'Desktop and mobile access', 'Role-based access control'],
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=85',
      imageAlt: 'Business team collaborating across devices',
    },
  ];
}
