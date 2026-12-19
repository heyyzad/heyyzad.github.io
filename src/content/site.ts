import { UI } from './ui.ts';

/** Who the site is for and how to reach him. */
export const SITE = {
  name: 'Haizad Hamsi',
  /** As on the CV; used in structured data only. */
  fullName: 'Mohammad Haizad bin Hamsi',
  tagline: UI.who,
  /** For search results and AI assistants: who he is and what he does, in one line. */
  description: {
    en: 'Haizad Hamsi, freelance software developer in Subang Jaya: websites, business systems, integration, and server setup and monitoring across Malaysia.',
    ms: 'Haizad Hamsi, pembangun perisian freelance di Subang Jaya: laman web, sistem perniagaan, integrasi, serta penyediaan dan pemantauan server di seluruh Malaysia.',
  },
  jobTitle: 'Freelance software and infrastructure developer',
  languages: ['en', 'ms'],
  areaServed: 'Malaysia',
  place: 'Subang Jaya',
  region: 'Selangor',
  country: 'MY',
  /** International format, no plus sign, as wa.me expects. */
  whatsapp: '601156431284',
  email: 'haizadhamsi12@gmail.com',
  github: 'https://github.com/heyyzad',
  linkedin: 'https://www.linkedin.com/in/haizadhamsi/',
} as const;
