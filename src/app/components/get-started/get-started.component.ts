import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-get-started',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './get-started.component.html',
  styleUrl: './get-started.component.css',
})
export class GetStartedComponent {
  name = '';
  email = '';
  phone = '';
  submitted = signal(false);

  onSubmit(): void {
    // Placeholder — wire this up to POST /api/leads on the Anthrolead
    // backend once that endpoint exists.
    this.submitted.set(true);
  }
}
