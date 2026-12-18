import { UI } from './ui.ts';

/** Who the site is for and how to reach him. */
export const SITE = {
  name: 'Haizad Hamsi',
  /** As on the CV; used in structured data only. */
  fullName: 'Mohammad Haizad bin Hamsi',
  tagline: UI.who,
  place: 'Subang Jaya',
  region: 'Selangor',
  country: 'MY',
  /** International format, no plus sign, as wa.me expects. */
  whatsapp: '601156431284',
  email: 'haizadhamsi12@gmail.com',
  github: 'https://github.com/heyyzad',
  linkedin: 'https://www.linkedin.com/in/haizadhamsi/',
} as const;
