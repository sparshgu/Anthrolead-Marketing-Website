import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

type LegalDocKey = 'privacy' | 'terms';

interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalDocument {
  key: LegalDocKey;
  title: string;
  subtitle: string;
  updated: string;
  sections: LegalSection[];
}

const LEGAL_DOCS: Record<LegalDocKey, LegalDocument> = {
  privacy: {
    key: 'privacy',
    title: 'Privacy Policy',
    subtitle:
      'How Anthrolead collects, uses, stores, and protects your business and customer information.',
    updated: 'December 2026',
    sections: [
      {
        id: 'overview',
        title: '1. Overview & Scope',
        paragraphs: [
          'Anthrolead ("we", "our", or "us") provides a cloud-based CRM platform designed for sales teams to manage leads, contacts, follow-ups, tasks, and reports. This Privacy Policy explains how we handle information on www.anthrolead.in and within the Anthrolead CRM workspace (crm.anthrolead.in).',
        ],
      },
      {
        id: 'data-collected',
        title: '2. Information We Collect',
        paragraphs: [
          'We collect only the information needed to deliver and support your CRM workspace:',
        ],
        bullets: [
          'Account & billing details: name, company name, work email, phone number, and license tier.',
          'CRM workspace data: leads, contacts, notes, follow-up logs, tasks, and Excel/CSV imports uploaded by your team.',
          'Usage & technical logs: browser type, device metadata, IP address, and session timestamps for security and reliability.',
        ],
      },
      {
        id: 'how-used',
        title: '3. How We Use Information',
        paragraphs: [
          'Your data is used strictly to operate, maintain, and improve Anthrolead services:',
        ],
        bullets: [
          'Authenticate users and enforce role-based access controls across your team.',
          'Deliver follow-up reminders, WhatsApp/email workflow actions, and analytics reports.',
          'Respond to demo requests, onboarding questions, and technical support inquiries.',
          'Detect unauthorized access, prevent abuse, and maintain encrypted cloud backups.',
        ],
      },
      {
        id: 'ownership',
        title: '4. Data Ownership & Third Parties',
        paragraphs: [
          'You retain 100% ownership of all leads, contacts, and files uploaded into Anthrolead. We never sell or rent your customer lists to third parties.',
          'Data is shared only with essential infrastructure or integration providers (such as cloud hosting, email delivery, or WhatsApp workflows you explicitly trigger) under strict confidentiality obligations.',
        ],
      },
      {
        id: 'security',
        title: '5. Security, Retention & Export',
        paragraphs: [
          'Anthrolead uses HTTPS/TLS encryption in transit, secure cloud backups, and role-based permissions. Administrators can export their CRM data to Excel or PDF at any time, or request account deletion by contacting anthrolead@gmail.com.',
        ],
      },
      {
        id: 'contact',
        title: '6. Contact Us',
        paragraphs: [
          'For privacy questions or data deletion requests, reach us at anthrolead@gmail.com or +91 70117 91093 (Noida, Uttar Pradesh, India).',
        ],
      },
    ],
  },
  terms: {
    key: 'terms',
    title: 'Terms & Conditions',
    subtitle:
      'The terms governing access to and use of the Anthrolead website, trial, and CRM platform.',
    updated: 'December 2026',
    sections: [
      {
        id: 'acceptance',
        title: '1. Acceptance of Terms',
        paragraphs: [
          'By accessing www.anthrolead.in, booking a demo, starting a free trial, or subscribing to Anthrolead CRM (crm.anthrolead.in), you agree to be bound by these Terms & Conditions on behalf of yourself or your organization.',
        ],
      },
      {
        id: 'accounts',
        title: '2. Workspace Accounts & Access',
        paragraphs: [
          'You are responsible for maintaining the confidentiality of your login credentials and managing user roles within your organization.',
        ],
        bullets: [
          'Each staff license is assigned to an authorized team member within your organization.',
          'You must provide accurate contact and billing information when activating a paid workspace.',
          'You may not misuse the platform to send spam, unlawful messages, or attempt unauthorized system access.',
        ],
      },
      {
        id: 'pricing-trials',
        title: '3. Trials, Licenses & Billing',
        paragraphs: [
          'Anthrolead offers a 7-day free trial for evaluation, followed by Annual, 3-Year, or Lifetime staff-based plans:',
        ],
        bullets: [
          'Paid subscriptions require a minimum purchase of 10 staff licenses.',
          'Annual and 3-Year plans are billed upfront for the selected billing term.',
          'Lifetime plan provides ongoing access to the subscribed Anthrolead CRM workspace with standard cloud updates.',
          'All fees are stated in Indian Rupees (INR) unless otherwise agreed in writing.',
        ],
      },
      {
        id: 'customer-data',
        title: '4. Customer Data & Acceptable Use',
        paragraphs: [
          'You remain the owner of all leads, contacts, notes, and documents stored in your workspace. You confirm that you have the necessary consent to store and contact the leads you import or message through integrated channels.',
        ],
      },
      {
        id: 'availability',
        title: '5. Service Availability & Liability',
        paragraphs: [
          'We strive for high availability, regular backups, and responsive support during onboarding and daily operations. To the maximum extent permitted by law, Anthrolead’s total liability for any claim arising from the service is limited to the fees paid by you in the preceding 12 months.',
        ],
      },
      {
        id: 'governing-law',
        title: '6. Governing Law & Support',
        paragraphs: [
          'These terms are governed by the laws of India, with jurisdiction in Uttar Pradesh. For questions regarding licensing, renewals, or these terms, contact anthrolead@gmail.com or +91 70117 91093.',
        ],
      },
    ],
  },
};

@Component({
  selector: 'app-legal',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './legal.component.html',
  styleUrl: './legal.component.css',
})
export class LegalComponent {
  private readonly route = inject(ActivatedRoute);

  private readonly docKey = toSignal(
    this.route.data.pipe(map((d) => (d['doc'] === 'terms' ? 'terms' : 'privacy') as LegalDocKey)),
    { initialValue: 'privacy' as LegalDocKey }
  );

  doc = computed(() => LEGAL_DOCS[this.docKey()]);
}
