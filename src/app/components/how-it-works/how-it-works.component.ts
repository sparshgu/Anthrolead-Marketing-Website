import { Component } from '@angular/core';

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  templateUrl: './how-it-works.component.html',
  styleUrl: './how-it-works.component.css',
})
export class HowItWorksComponent {
  steps = [
    {
      num: '1',
      title: 'Import',
      desc: 'Upload your Excel file and validate the data before it lands.',
    },
    {
      num: '2',
      title: 'Assign',
      desc: 'Hand leads and tasks to the right team member.',
    },
    {
      num: '3',
      title: 'Track',
      desc: 'Log calls, emails and follow-ups, and see every lead’s stage at a glance.',
    },
    {
      num: '4',
      title: 'Close',
      desc: 'Move leads to Converted and watch your numbers grow.',
    },
  ];
}
