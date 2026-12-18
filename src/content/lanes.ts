import type { Lane } from './types.ts';

// The four kinds of work, in the order the home page shows them.
export const LANES: readonly Lane[] = [
  {
    id: 'web',
    name: { en: 'Websites', ms: 'Laman web' },
    line: {
      en: 'Corporate and campaign websites, designed mobile-first and maintained after launch.',
      ms: 'Laman web korporat dan kempen, direka mesra telefon dan diselenggara selepas pelancaran.',
    },
    tools: 'HTML · CSS · JavaScript · Laravel · Tailwind · Three.js',
  },
  {
    id: 'sys',
    name: { en: 'Business systems', ms: 'Sistem perniagaan' },
    line: {
      en: 'Payment, approval and staff platforms, including the admin tools behind them.',
      ms: 'Platform pembayaran, kelulusan dan kakitangan, termasuk alatan pentadbiran di belakangnya.',
    },
    tools: 'Laravel · Next.js · TypeScript · PostgreSQL · MySQL · Redis · Playwright',
  },
  {
    id: 'link',
    name: { en: 'Integration', ms: 'Integrasi' },
    line: {
      en: 'Middleware that connects systems from different vendors into one workflow.',
      ms: 'Middleware yang menghubungkan sistem daripada vendor berbeza dalam satu aliran kerja.',
    },
    tools: 'Go · TCP sockets · Windows services',
  },
  {
    id: 'infra',
    name: { en: 'Infrastructure', ms: 'Infrastruktur' },
    line: {
      en: 'Virtualisation, sign-in with MFA, backups, and alerts the moment something fails.',
      ms: 'Virtualisasi, log masuk dengan MFA, backup, dan amaran sebaik sahaja berlaku kegagalan.',
    },
    tools: 'Hyper-V · Proxmox · Bash · PowerShell · Telegram',
  },
];
