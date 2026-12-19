// Single place to point the frontend at the Anthrolead backend.
// Swap this for a proper environments/ setup once we add a build
// pipeline that needs different URLs per environment (dev/staging/prod).
export const API_BASE_URL = 'http://localhost:3000/api';
export const CRM_LOGIN_URL = 'https://crm.anthrolead.in/login';

export interface SocialLink {
  id: 'instagram' | 'whatsapp' | 'youtube' | 'linkedin';
  label: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/anthroleadcrm/',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Channel',
    href: 'https://whatsapp.com/channel/0029VbEVxkUFsn0anLwNrj3z',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@Anthrolead-p6l',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/anthrolead-crm-7a859b440/',
  },
];
