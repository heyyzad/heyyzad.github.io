import type { L10n, LaneId, Status } from './types.ts';

// Every interface string, in English and Malay.
export const UI = {
  endCut: {
    en: 'Preview ends here. The live page continues.',
    ms: 'Pratonton berakhir di sini. Halaman sebenar lebih panjang.',
  },
  endFull: { en: 'End of page.', ms: 'Akhir halaman.' },
  openLive: { en: 'Open the live site', ms: 'Buka laman sebenar' },
  capAlt: { en: 'Capture of the page: ', ms: 'Tangkapan halaman: ' },
  toLight: { en: 'Switch to light mode', ms: 'Tukar ke mod cerah' },
  toDark: { en: 'Switch to dark mode', ms: 'Tukar ke mod gelap' },
  who: {
    en: 'Freelance software and infrastructure, Subang Jaya',
    ms: 'Freelance perisian dan infrastruktur, Subang Jaya',
  },
  sWork: { en: 'Work', ms: 'Kerja' },
  sDo: { en: 'What I do', ms: 'Apa saya buat' },
  sMore: { en: 'Internal systems', ms: 'Sistem dalaman' },
  lGoal: { en: 'Objective', ms: 'Objektif' },
  lRole: { en: 'My role', ms: 'Peranan saya' },
  lWhy: { en: 'Design decision', ms: 'Keputusan reka bentuk' },
  lNext: { en: 'Next project', ms: 'Projek seterusnya' },
  lStack: { en: 'Tech stack', ms: 'Teknologi' },
  lSkills: { en: 'Skills', ms: 'Kemahiran' },
  lProof: { en: 'Highlights', ms: 'Sorotan' },
  lFlow: { en: 'How it works', ms: 'Cara ia berfungsi' },
  lRun: { en: 'Test run', ms: 'Larian ujian' },
  lShots: { en: 'Screenshots', ms: 'Tangkapan skrin' },
  shotsNote: {
    en: 'Real system, demo data, client name removed.',
    ms: 'Sistem sebenar, data demo, nama klien dibuang.',
  },
  shotsOpen: { en: 'Open the full picture', ms: 'Buka gambar penuh' },
  lDemo: { en: 'Interactive demo', ms: 'Demo interaktif' },
  lAlert: { en: 'Sample alert', ms: 'Contoh amaran' },
  alertNote: {
    en: 'The real message format, with made-up values.',
    ms: 'Format mesej sebenar, dengan nilai rekaan.',
  },
  privUrl: { en: 'internal system · no screenshots', ms: 'sistem dalaman · tiada tangkapan skrin' },
  privUrlShots: { en: 'internal system · demo screens', ms: 'sistem dalaman · skrin demo' },
  projects: { en: 'projects', ms: 'projek' },
  project1: { en: 'project', ms: 'projek' },
  priv: { en: 'internal', ms: 'dalaman' },
  sHow: { en: 'How I work', ms: 'Proses kerja' },
  sContact: { en: 'Contact', ms: 'Hubungi' },
  msgBase: {
    en: 'Hi Haizad, I came across your portfolio.',
    ms: 'Salam Haizad, saya telah melihat portfolio anda.',
  },
  msgSite: {
    en: " I'd like to discuss a website project.",
    ms: ' Saya ingin berbincang tentang projek laman web.',
  },
  msgSystem: {
    en: " I'd like to discuss a system or integration project.",
    ms: ' Saya ingin berbincang tentang projek sistem atau integrasi.',
  },
  msgCare: {
    en: " I'd like to discuss servers, VMs or monitoring.",
    ms: ' Saya ingin berbincang tentang server, VM atau pemantauan.',
  },
  /** {name} becomes the project's name. */
  msgProject: {
    en: ' I saw your {name} project and would like to discuss something similar.',
    ms: ' Saya telah melihat projek {name} anda dan ingin berbincang tentang projek yang serupa.',
  },
  msgNone: { en: " I'd like to discuss a project.", ms: ' Saya ingin berbincang tentang satu projek.' },
  waTalk: { en: "Let's talk", ms: 'Jom bincang' },
  waChat: { en: 'Chat', ms: 'Chat' },
  heroHint: { en: 'Drag to spin · tap to open', ms: 'Seret untuk pusing · ketik untuk buka' },
  heroLede: {
    en: 'I build and support websites, business systems and their infrastructure. Tap a screen to explore.',
    ms: 'Saya membina laman web, sistem perniagaan dan infrastrukturnya. Ketik skrin untuk meneroka.',
  },
  ringLabel: {
    en: 'Sites I built, in a ring. Arrow keys to turn it, Enter to open the one in front.',
    ms: 'Laman yang saya bina, disusun dalam bulatan. Kekunci anak panah untuk memusing, Enter untuk membuka laman di hadapan.',
  },
  heroOpen: { en: 'Open this site', ms: 'Buka laman ini' },
  heroAll: { en: 'All work', ms: 'Semua kerja' },
  srTools: {
    en: 'Tools: Laravel, Next.js, React, Go, PostgreSQL, Docker, Three.js, Hyper-V, Proxmox.',
    ms: 'Alat: Laravel, Next.js, React, Go, PostgreSQL, Docker, Three.js, Hyper-V, Proxmox.',
  },
  srSkills: {
    en: 'Skills: websites, systems, online payments, servers and virtual machines, monitoring, single sign-on, backups.',
    ms: 'Kemahiran: laman web, sistem, bayaran online, server dan mesin maya, pemantauan, log masuk tunggal, backup.',
  },
  doIntro: {
    en: 'Four service areas, each backed by delivered projects.',
    ms: 'Empat bidang perkhidmatan, setiap satu disokong projek sebenar.',
  },
  workExplore: { en: 'Explore the site', ms: 'Teroka laman' },
  moreIntro: {
    en: "Client systems that are not open to the public. Each case study covers the objective, my role, how the system works and the evidence. Screenshots, where shown, use demo data with the client's name removed.",
    ms: 'Sistem klien yang tidak dibuka kepada umum. Setiap kajian kes merangkumi objektif, peranan saya, cara sistem berfungsi dan buktinya. Tangkapan skrin, jika ada, menggunakan data demo dengan nama klien dibuang.',
  },
  step1: { en: 'Discuss', ms: 'Bincang' },
  step1Text: {
    en: 'We start with a short chat on WhatsApp or a call to understand your goals, scope and timeline.',
    ms: 'Kita mulakan dengan perbincangan ringkas di WhatsApp atau panggilan untuk memahami matlamat, skop dan tempoh projek.',
  },
  step2: { en: 'Prototype', ms: 'Prototaip' },
  step2Text: {
    en: 'You review something working early: a concept site on your phone, or a proof of concept for a system or server setup.',
    ms: 'Anda menilai sesuatu yang berfungsi lebih awal: laman konsep di telefon anda, atau bukti konsep (POC) untuk sistem atau persediaan server.',
  },
  step3: { en: 'Build', ms: 'Bina' },
  step3Text: {
    en: 'I build the production version, test it thoroughly and document how it runs.',
    ms: 'Saya membangunkan versi sebenar, mengujinya dengan teliti dan mendokumenkan cara ia beroperasi.',
  },
  step4: { en: 'Support', ms: 'Sokongan' },
  step4Text: {
    en: 'After launch, I handle updates, backups and monitoring so it keeps running reliably.',
    ms: 'Selepas pelancaran, saya uruskan kemas kini, backup dan pemantauan supaya ia terus berjalan dengan lancar.',
  },
  shoutA: { en: 'Have a project?', ms: 'Ada projek?' },
  shoutB: { en: "Let's talk.", ms: 'Mari bincang.' },
  askLabel: { en: 'What do you need?', ms: 'Apa yang anda perlukan?' },
  topicSite: { en: 'Website', ms: 'Laman web' },
  topicSystem: { en: 'System or integration', ms: 'Sistem atau integrasi' },
  topicCare: { en: 'Servers, VMs or monitoring', ms: 'Server, VM atau pemantauan' },
  waOpen: { en: 'Open WhatsApp', ms: 'Buka WhatsApp' },
  orEmail: { en: 'Or email', ms: 'Atau emel' },
  about1: {
    en: "I'm Haizad, a freelance software and infrastructure developer based in Subang Jaya. I design and build software, and I run the servers it depends on.",
    ms: 'Saya Haizad, freelancer perisian dan infrastruktur yang berpangkalan di Subang Jaya. Saya mereka dan membina perisian, serta menguruskan server yang menjalankannya.',
  },
  about2: {
    en: 'My work goes beyond websites: business systems with payments and approval workflows, middleware that integrates systems from different vendors, and the virtual machines, backups and monitoring that support it all.',
    ms: 'Skop kerja saya melangkaui laman web: sistem perniagaan dengan pembayaran dan aliran kelulusan, middleware yang mengintegrasikan sistem daripada vendor berbeza, serta mesin maya, backup dan pemantauan yang menyokong semuanya.',
  },
  about3: {
    en: "I have delivered work for a payment company, government departments, a state authority and a rail operator's contractor team, alongside small and medium businesses.",
    ms: 'Saya telah menyiapkan kerja untuk sebuah syarikat pembayaran, jabatan kerajaan, sebuah pihak berkuasa negeri dan pasukan kontraktor sebuah pengendali rel, di samping perniagaan kecil dan sederhana.',
  },
  about4: {
    en: 'I take projects from design through deployment and ongoing monitoring, and I document everything as runbooks and test evidence, so the work can be audited and handed over with confidence.',
    ms: 'Saya mengendalikan projek dari reka bentuk hingga deployment dan pemantauan berterusan, serta mendokumenkan semuanya sebagai runbook dan bukti ujian supaya kerja boleh diaudit dan diserahkan dengan yakin.',
  },
  backTop: { en: 'Back to top', ms: 'Ke atas' },
  menuStart: { en: 'Start', ms: 'Mula' },
  fabChatOn: { en: 'Chat on', ms: 'Sembang di' },
  screenSize: { en: 'Screen size', ms: 'Saiz skrin' },
  devDesktop: { en: 'Desktop', ms: 'Desktop' },
  devPhone: { en: 'Phone', ms: 'Telefon' },
  liveSite: { en: 'Live site', ms: 'Laman sebenar' },
  conceptNote: {
    en: 'A self-initiated concept for a fictional business.',
    ms: 'Konsep inisiatif sendiri untuk perniagaan rekaan.',
  },
  captureNote: {
    en: 'Captured from the live page, December 2026. Buttons in this preview are inactive.',
    ms: 'Tangkapan halaman sebenar, Disember 2026. Butang dalam pratonton ini tidak aktif.',
  },
  info: { en: 'Info', ms: 'Info' },
  nfTitle: { en: 'Page not found', ms: 'Halaman tidak dijumpai' },
  nfText: {
    en: 'This address does not lead to a page on this site. The work and contact details are on the home page.',
    ms: 'Alamat ini tidak membawa ke mana-mana halaman di laman ini. Hasil kerja dan maklumat hubungan ada di laman utama.',
  },
  nfHome: { en: 'Go to the home page', ms: 'Ke laman utama' },
  waAria: { en: 'Chat on WhatsApp', ms: 'Sembang di WhatsApp' },
  /** Read after the WhatsApp button's visible word, so its name starts with what it shows. */
  waOn: { en: 'on WhatsApp', ms: 'di WhatsApp' },
  prevSite: { en: 'Previous site', ms: 'Laman sebelum' },
  nextSite: { en: 'Next site', ms: 'Laman seterusnya' },
  close: { en: 'Close', ms: 'Tutup' },
  prevWork: { en: 'Previous work', ms: 'Kerja sebelum' },
  nextWork: { en: 'Next work', ms: 'Kerja seterusnya' },
  // added for the real site (the mockup had these in English only)
  menu: { en: 'Menu', ms: 'Menu' },
  sections: { en: 'Sections', ms: 'Bahagian' },
  language: { en: 'Language', ms: 'Bahasa' },
  faq: { en: 'Questions', ms: 'Soalan lazim' },
  recruiters: { en: 'For recruiters', ms: 'Untuk perekrut' },
  email: { en: 'Email', ms: 'Emel' },
  workLabel: { en: 'Work you can open', ms: 'Kerja yang boleh dibuka' },
  whoShort: { en: 'Freelance, Subang Jaya', ms: 'Freelance, Subang Jaya' },
} satisfies Record<string, L10n>;

export const STATUS: Record<Status, L10n> = {
  live: { en: 'Live', ms: 'Live' },
  concept: { en: 'Concept', ms: 'Konsep' },
  demo: { en: 'Demo', ms: 'Demo' },
};

// The two moving ribbons under the hero.
export const SKILL_RIBBON: readonly L10n[] = [
  { en: 'Websites', ms: 'Laman web' },
  { en: 'Systems', ms: 'Sistem' },
  { en: 'Online payments', ms: 'Bayaran online' },
  { en: 'Servers', ms: 'Server' },
  { en: 'Virtual machines', ms: 'Mesin maya' },
  { en: 'Monitoring', ms: 'Pemantauan' },
  { en: 'Integration', ms: 'Integrasi' },
  { en: 'Single sign-on', ms: 'Log masuk tunggal' },
  { en: 'Backups', ms: 'Backup' },
];
export const TOOL_RIBBON: readonly string[] = [
  'Laravel',
  'Next.js',
  'React',
  'TypeScript',
  'Go',
  'PostgreSQL',
  'Docker',
  'Bash',
  'Hyper-V',
  'Proxmox',
  'Three.js',
];

export const LANE_TINT: Record<LaneId, string> = { web: '#3D6FD9', sys: '#2FA35B', link: '#F0A030', infra: '#6C7BFF' };

// Wording for the two-server failover demo on Servers and VMs.
export const VM_DEMO = {
  a: 'Server A',
  b: 'Server B',
  chips: [
    { en: 'Directory', ms: 'Direktori' },
    { en: 'Sign-in + MFA', ms: 'Log masuk + MFA' },
    { en: 'Monitoring', ms: 'Pemantauan' },
    { en: 'Logs', ms: 'Log' },
    { en: 'Backup', ms: 'Backup' },
    { en: 'Database', ms: 'Pangkalan data' },
  ],
  stop: { en: 'Stop server A', ms: 'Hentikan server A' },
  start: { en: 'Start server A again', ms: 'Hidupkan semula server A' },
  capUp: {
    en: 'Failover design: stop one server and watch its virtual machines move.',
    ms: 'Reka bentuk failover: hentikan satu server dan lihat mesin mayanya berpindah.',
  },
  capDown: {
    en: 'Server A is down. Its virtual machines restart automatically on server B.',
    ms: 'Server A terhenti. Mesin mayanya dihidupkan semula secara automatik di server B.',
  },
  note: {
    en: 'This illustrates the production cluster design. Storage failover was proven in the lab; moving virtual machines between hosts is tested on the production hardware.',
    ms: 'Ini menggambarkan reka bentuk kluster production. Failover storan telah dibuktikan di makmal; pemindahan mesin maya antara hos diuji pada perkakasan production.',
  },
};
