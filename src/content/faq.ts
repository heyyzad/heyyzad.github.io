import { SITE } from './site.ts';
import type { Faq } from './types.ts';

/** The questions block near Contact. No pricing question (Haizad, 18 Dec 2026). */
export const FAQ: readonly Faq[] = [
  {
    q: { en: 'What kind of work do you take on?', ms: 'Apakah jenis kerja yang anda ambil?' },
    a: {
      en: 'Websites, business systems and integration between systems, plus the servers, virtual machines and monitoring they run on. Many projects combine more than one of these.',
      ms: 'Laman web, sistem perniagaan dan integrasi antara sistem, serta server, mesin maya dan pemantauan yang menyokongnya. Banyak projek menggabungkan lebih daripada satu bidang ini.',
    },
  },
  {
    q: { en: 'Where are you based?', ms: 'Di manakah anda berpangkalan?' },
    a: {
      en: `${SITE.place}, ${SITE.region}. I meet clients in person around the Klang Valley, and work remotely with clients elsewhere in Malaysia.`,
      ms: `${SITE.place}, ${SITE.region}. Saya boleh berjumpa klien secara bersemuka di sekitar Lembah Klang, dan bekerja secara jarak jauh dengan klien di luar Lembah Klang.`,
    },
  },
  {
    q: { en: 'How does a project usually run?', ms: 'Bagaimanakah sesebuah projek biasanya berjalan?' },
    a: {
      en: 'We agree the goals, scope and timeline first, and you review a working prototype early. I then build, test and document the production version, and can look after updates, backups and monitoring after launch.',
      ms: 'Kita persetujui matlamat, skop dan tempoh masa dahulu, dan anda menilai prototaip yang berfungsi lebih awal. Saya kemudian membina, menguji dan mendokumenkan versi sebenar, serta boleh menguruskan kemas kini, backup dan pemantauan selepas pelancaran.',
    },
  },
  {
    q: { en: 'How can I reach you?', ms: 'Bagaimanakah cara menghubungi anda?' },
    a: {
      en: `WhatsApp is the fastest: use any WhatsApp button on this page. You can also email ${SITE.email}.`,
      ms: `WhatsApp paling pantas: gunakan mana-mana butang WhatsApp di halaman ini. Anda juga boleh menghantar emel ke ${SITE.email}.`,
    },
  },
];
