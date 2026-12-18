// Work with pages you can open. Every number and tool here was checked against the project itself.
// Private clients are described, never named.
import type { PublicProject } from '../types.ts';

export const PUBLIC_WORK: PublicProject[] = [
  {
    type: 'public',
    key: 'tingkap',
    slug: 'tingkap-travel',
    lane: 'web',
    name: 'Tingkap Travel',
    kind: { en: 'Travel agency website', ms: 'Laman web agensi pelancongan' },
    goal: {
      en: 'Let customers find, compare and enquire about tour packages from their phone, without having to call the office first.',
      ms: 'Membolehkan pelanggan mencari, membanding dan bertanya tentang pakej lawatan melalui telefon, tanpa perlu menghubungi pejabat terlebih dahulu.',
    },
    role: {
      en: 'Design, content structure and front-end development. The agency, packages and prices are fictional.',
      ms: 'Reka bentuk, struktur kandungan dan pembangunan front-end. Agensi, pakej dan harganya adalah rekaan.',
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    skills: [
      { en: 'UI design', ms: 'Reka bentuk UI' },
      { en: 'Mobile-first layout', ms: 'Susun atur mesra telefon' },
      { en: 'Search and filtering', ms: 'Carian dan penapisan' },
      { en: 'Bilingual content', ms: 'Kandungan dwibahasa' },
    ],
    facts: [
      { en: '5 pages, built mobile-first', ms: '5 halaman, dibina mesra telefon' },
      {
        en: '15 tour packages with pricing and filters',
        ms: '15 pakej lawatan dengan harga dan penapis',
      },
      {
        en: 'Side-by-side comparison of up to 3 packages',
        ms: 'Perbandingan sehingga 3 pakej secara sebelah-menyebelah',
      },
    ],
    extra: [
      {
        en: 'Interactive aircraft-window hero that respects reduced-motion settings',
        ms: 'Hero interaktif bertemakan tingkap pesawat yang mematuhi tetapan kurang gerakan',
      },
    ],
    status: 'concept',
    tint: '#3D6FD9',
    url: 'heyyzad.github.io/tingkap-travel',
    link: 'https://heyyzad.github.io/tingkap-travel/',
    desc: {
      en: 'A fully working concept site for a fictional travel agency, where customers search, filter and compare tour packages on their phone.',
      ms: 'Laman konsep yang berfungsi sepenuhnya untuk agensi pelancongan rekaan, membolehkan pelanggan mencari, menapis dan membandingkan pakej lawatan melalui telefon.',
    },
    pictures: { card: 'tingkap-card.webp', wide: 'tingkap-wide.webp' },
    pages: [
      {
        key: 'home',
        label: { en: 'Home', ms: 'Utama' },
        d: {
          files: [
            { f: 'tingkap-home-d1.webp', h: 1800 },
            { f: 'tingkap-home-d2.webp', h: 1800 },
            { f: 'tingkap-home-d3.webp', h: 1800 },
            { f: 'tingkap-home-d4.webp', h: 380 },
          ],
          cut: false,
        },
        m: {
          files: [
            { f: 'tingkap-home-m1.webp', h: 2400 },
            { f: 'tingkap-home-m2.webp', h: 2400 },
            { f: 'tingkap-home-m3.webp', h: 2400 },
            { f: 'tingkap-home-m4.webp', h: 2062 },
          ],
          cut: false,
        },
      },
      {
        key: 'pakej',
        label: { en: 'Packages', ms: 'Pakej' },
        d: {
          files: [
            { f: 'tingkap-pakej-d1.webp', h: 1800 },
            { f: 'tingkap-pakej-d2.webp', h: 1800 },
            { f: 'tingkap-pakej-d3.webp', h: 187 },
          ],
          cut: false,
        },
        m: {
          files: [
            { f: 'tingkap-pakej-m1.webp', h: 2400 },
            { f: 'tingkap-pakej-m2.webp', h: 2400 },
            { f: 'tingkap-pakej-m3.webp', h: 2400 },
            { f: 'tingkap-pakej-m4.webp', h: 2357 },
          ],
          cut: false,
        },
      },
      {
        key: 'destinasi',
        label: { en: 'Destinations', ms: 'Destinasi' },
        d: {
          files: [{ f: 'tingkap-destinasi-d1.webp', h: 1800 }, { f: 'tingkap-destinasi-d2.webp', h: 634 }],
          cut: false,
        },
        m: {
          files: [{ f: 'tingkap-destinasi-m1.webp', h: 2400 }, { f: 'tingkap-destinasi-m2.webp', h: 1285 }],
          cut: false,
        },
      },
    ],
  },
  {
    type: 'public',
    key: 'dakap',
    slug: 'dakap-care',
    lane: 'web',
    name: 'Dakap Care',
    kind: { en: 'Welfare NGO website', ms: 'Laman web NGO kebajikan' },
    goal: {
      en: 'Give the community one approachable channel to request aid, donate or volunteer, in the language they use every day.',
      ms: 'Menyediakan satu saluran yang mudah didekati untuk memohon bantuan, menyumbang atau menjadi sukarelawan, dalam bahasa yang digunakan seharian.',
    },
    role: {
      en: 'Design and front-end development. The NGO and its figures are fictional, and the forms are not connected to a backend.',
      ms: 'Reka bentuk dan pembangunan front-end. NGO dan angkanya adalah rekaan, dan borangnya tidak disambungkan kepada sistem backend.',
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'Lucide icons'],
    skills: [
      { en: 'UI design', ms: 'Reka bentuk UI' },
      { en: 'Form design', ms: 'Reka bentuk borang' },
      { en: 'Malay copywriting', ms: 'Penulisan kandungan Bahasa Melayu' },
      { en: 'Mobile-first layout', ms: 'Susun atur mesra telefon' },
    ],
    facts: [
      { en: '9 pages, written in Bahasa Melayu', ms: '9 halaman dalam Bahasa Melayu' },
      {
        en: 'Aid application split into 4 short steps',
        ms: 'Permohonan bantuan dipecahkan kepada 4 langkah ringkas',
      },
      {
        en: 'Campaign pages with a progress bar for each fund',
        ms: 'Halaman kempen dengan bar kemajuan bagi setiap tabung',
      },
    ],
    status: 'concept',
    tint: '#1E8F93',
    url: 'heyyzad.github.io/dakap-care',
    link: 'https://heyyzad.github.io/dakap-care/',
    desc: {
      en: 'A Malay-language concept site for a fictional welfare NGO, bringing aid requests, donations and volunteering into one place.',
      ms: 'Laman konsep berbahasa Melayu untuk NGO kebajikan rekaan, menghimpunkan permohonan bantuan, sumbangan dan pendaftaran sukarelawan di satu tempat.',
    },
    pictures: { card: 'dakap-card.webp', wide: 'dakap-wide.webp' },
    pages: [
      {
        key: 'home',
        label: { en: 'Home', ms: 'Utama' },
        d: {
          files: [
            { f: 'dakap-home-d1.webp', h: 1800 },
            { f: 'dakap-home-d2.webp', h: 1800 },
            { f: 'dakap-home-d3.webp', h: 1800 },
            { f: 'dakap-home-d4.webp', h: 1800 },
          ],
          cut: true,
        },
        m: {
          files: [
            { f: 'dakap-home-m1.webp', h: 2400 },
            { f: 'dakap-home-m2.webp', h: 2400 },
            { f: 'dakap-home-m3.webp', h: 2400 },
            { f: 'dakap-home-m4.webp', h: 2400 },
          ],
          cut: true,
        },
      },
      {
        key: 'bantuan',
        label: { en: 'Get aid', ms: 'Bantuan' },
        d: {
          files: [{ f: 'dakap-bantuan-d1.webp', h: 1800 }, { f: 'dakap-bantuan-d2.webp', h: 1552 }],
          cut: false,
        },
        m: {
          files: [
            { f: 'dakap-bantuan-m1.webp', h: 2400 },
            { f: 'dakap-bantuan-m2.webp', h: 2400 },
            { f: 'dakap-bantuan-m3.webp', h: 406 },
          ],
          cut: false,
        },
      },
      {
        key: 'kempen',
        label: { en: 'Campaigns', ms: 'Kempen' },
        d: {
          files: [
            { f: 'dakap-kempen-d1.webp', h: 1800 },
            { f: 'dakap-kempen-d2.webp', h: 1800 },
            { f: 'dakap-kempen-d3.webp', h: 69 },
          ],
          cut: false,
        },
        m: {
          files: [
            { f: 'dakap-kempen-m1.webp', h: 2400 },
            { f: 'dakap-kempen-m2.webp', h: 2400 },
            { f: 'dakap-kempen-m3.webp', h: 2175 },
          ],
          cut: false,
        },
      },
    ],
  },
  {
    type: 'public',
    key: 'arusbina',
    slug: 'arusbina-engineering',
    lane: 'web',
    name: 'Arusbina Engineering',
    kind: { en: 'Engineering company website', ms: 'Laman web syarikat kejuruteraan' },
    goal: {
      en: "Present the contractor's services in the order a project actually runs, so buyers can quickly see which stage they need.",
      ms: 'Mempersembahkan perkhidmatan kontraktor mengikut urutan sebenar projek, supaya pembeli dapat mengenal pasti peringkat yang diperlukan dengan cepat.',
    },
    role: {
      en: 'Explored six design directions, then designed and built this one in full. The company and its projects are fictional.',
      ms: 'Meneroka enam hala tuju reka bentuk, kemudian mereka dan membina yang ini sepenuhnya. Syarikat dan projeknya adalah rekaan.',
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'Lucide icons'],
    skills: [
      { en: 'Design exploration', ms: 'Penerokaan reka bentuk' },
      { en: 'Information architecture', ms: 'Seni bina maklumat' },
      { en: 'Filterable project gallery', ms: 'Galeri projek bertapis' },
    ],
    facts: [
      { en: '6 pages, designed and built in full', ms: '6 halaman, direka dan dibina sepenuhnya' },
      {
        en: 'Services organised by project stage, from design to installation',
        ms: 'Perkhidmatan disusun mengikut peringkat projek, dari reka bentuk hingga pemasangan',
      },
      {
        en: 'Project portfolio filterable by industry',
        ms: 'Portfolio projek boleh ditapis mengikut industri',
      },
    ],
    status: 'concept',
    tint: '#E8502E',
    url: 'heyyzad.github.io/arusbina-engineering',
    link: 'https://heyyzad.github.io/arusbina-engineering/',
    desc: {
      en: 'A concept site for a fictional electrical power contractor, structured around the project lifecycle: design, build, test and install.',
      ms: 'Laman konsep untuk kontraktor kuasa elektrik rekaan, distrukturkan mengikut kitaran projek: reka bentuk, bina, uji dan pasang.',
    },
    pictures: { card: 'arusbina-card.webp', wide: 'arusbina-wide.webp' },
    pages: [
      {
        key: 'home',
        label: { en: 'Home', ms: 'Utama' },
        d: {
          files: [
            { f: 'arusbina-home-d1.webp', h: 1800 },
            { f: 'arusbina-home-d2.webp', h: 1800 },
            { f: 'arusbina-home-d3.webp', h: 1629 },
          ],
          cut: false,
        },
        m: {
          files: [
            { f: 'arusbina-home-m1.webp', h: 2400 },
            { f: 'arusbina-home-m2.webp', h: 2400 },
            { f: 'arusbina-home-m3.webp', h: 2374 },
          ],
          cut: false,
        },
      },
      {
        key: 'solutions',
        label: { en: 'Solutions', ms: 'Solusi' },
        d: {
          files: [
            { f: 'arusbina-solutions-d1.webp', h: 1800 },
            { f: 'arusbina-solutions-d2.webp', h: 1800 },
            { f: 'arusbina-solutions-d3.webp', h: 1800 },
            { f: 'arusbina-solutions-d4.webp', h: 1800 },
          ],
          cut: true,
        },
        m: {
          files: [
            { f: 'arusbina-solutions-m1.webp', h: 2400 },
            { f: 'arusbina-solutions-m2.webp', h: 2400 },
            { f: 'arusbina-solutions-m3.webp', h: 2400 },
            { f: 'arusbina-solutions-m4.webp', h: 2400 },
          ],
          cut: true,
        },
      },
      {
        key: 'projects',
        label: { en: 'Projects', ms: 'Projek' },
        d: {
          files: [{ f: 'arusbina-projects-d1.webp', h: 1800 }, { f: 'arusbina-projects-d2.webp', h: 945 }],
          cut: false,
        },
        m: {
          files: [
            { f: 'arusbina-projects-m1.webp', h: 2400 },
            { f: 'arusbina-projects-m2.webp', h: 2400 },
            { f: 'arusbina-projects-m3.webp', h: 1025 },
          ],
          cut: false,
        },
      },
    ],
  },
  {
    type: 'public',
    key: 'wakaf',
    slug: 'global-wakaf',
    lane: 'sys',
    name: 'Global Wakaf',
    kind: { en: 'Waqf donation portal', ms: 'Portal sumbangan wakaf' },
    goal: {
      en: 'Make it simple for anyone to fund translated Qurans online, with every payment recorded exactly once.',
      ms: 'Memudahkan sesiapa sahaja mewakafkan Al-Quran terjemahan secara dalam talian, dengan setiap bayaran direkodkan tepat sekali.',
    },
    role: {
      en: 'Built the main WordPress site and most of the donation application (the Donate tab), plus SEO and two custom WordPress plugins.',
      ms: 'Membina laman utama WordPress dan sebahagian besar aplikasi sumbangan (tab Wakaf), serta kerja SEO dan dua plugin WordPress khas.',
    },
    stack: [
      'WordPress',
      'Laravel 12',
      'PHP 8.3',
      'MySQL 8',
      'Redis',
      'Tailwind CSS',
      'Alpine.js',
      'Docker',
      'GitHub Actions',
    ],
    skills: [
      { en: 'Payment integration', ms: 'Integrasi pembayaran' },
      { en: 'Data privacy and retention', ms: 'Privasi dan penyimpanan data' },
      { en: 'Background processing', ms: 'Pemprosesan latar' },
      { en: 'Automated testing', ms: 'Ujian automatik' },
      { en: 'SEO', ms: 'SEO' },
    ],
    facts: [
      {
        en: 'Each payment is recorded once, even if the payment provider reports it twice',
        ms: 'Setiap bayaran direkodkan sekali sahaja, walaupun penyedia pembayaran melaporkannya dua kali',
      },
      {
        en: 'Records of donors who never paid are deleted after 90 days',
        ms: 'Rekod penderma yang tidak membuat bayaran dipadam selepas 90 hari',
      },
      {
        en: 'Amounts are calculated on the server, never trusted from the browser',
        ms: 'Jumlah dikira di server, tidak sekali-kali diambil daripada pelayar',
      },
    ],
    extra: [
      {
        en: 'Around 75 automated tests covering the payment flow',
        ms: 'Kira-kira 75 ujian automatik meliputi aliran pembayaran',
      },
      {
        en: 'Daily donation summary delivered to Telegram each morning',
        ms: 'Ringkasan sumbangan harian dihantar ke Telegram setiap pagi',
      },
    ],
    status: 'live',
    tint: '#2FA35B',
    url: 'globalwakafalquran.org',
    link: 'https://globalwakafalquran.org/',
    desc: {
      en: 'A live platform for funding Quran printing: donors choose a translation and the number of copies, then pay online.',
      ms: 'Platform yang sedang beroperasi untuk mewakafkan cetakan Al-Quran: penderma memilih terjemahan dan bilangan naskhah, kemudian membayar secara dalam talian.',
    },
    pictures: { card: 'wakaf-card.webp', wide: 'wakaf-wide.webp' },
    pages: [
      {
        key: 'site',
        label: { en: 'Home', ms: 'Utama' },
        d: {
          files: [
            { f: 'wakaf-site-d1.webp', h: 1800 },
            { f: 'wakaf-site-d2.webp', h: 1800 },
            { f: 'wakaf-site-d3.webp', h: 1800 },
            { f: 'wakaf-site-d4.webp', h: 1750 },
          ],
          cut: false,
        },
        m: {
          files: [
            { f: 'wakaf-site-m1.webp', h: 2400 },
            { f: 'wakaf-site-m2.webp', h: 2400 },
            { f: 'wakaf-site-m3.webp', h: 2400 },
            { f: 'wakaf-site-m4.webp', h: 1764 },
          ],
          cut: false,
        },
      },
      {
        key: 'home',
        label: { en: 'Donate', ms: 'Wakaf' },
        d: {
          files: [
            { f: 'wakaf-home-d1.webp', h: 1800 },
            { f: 'wakaf-home-d2.webp', h: 1800 },
            { f: 'wakaf-home-d3.webp', h: 1310 },
          ],
          cut: false,
        },
        m: { files: [{ f: 'wakaf-home-m1.webp', h: 2400 }, { f: 'wakaf-home-m2.webp', h: 922 }], cut: false },
      },
    ],
  },
  {
    type: 'public',
    key: 'tradax',
    slug: 'tradax',
    lane: 'web',
    name: 'Tradax',
    kind: { en: 'Corporate website', ms: 'Laman web korporat' },
    goal: {
      en: 'Position the company as a product business grounded in real delivery work, with its products already in production.',
      ms: 'Memposisikan syarikat sebagai perniagaan produk yang lahir daripada pengalaman penyampaian sebenar, dengan produknya sudah beroperasi.',
    },
    role: {
      en: 'Development: the Laravel templates, the 3D hero scene and the Docker deployment.',
      ms: 'Pembangunan: templat Laravel, babak 3D pada hero dan deployment menggunakan Docker.',
    },
    stack: ['Laravel 11', 'PHP 8.3', 'Blade', 'Tailwind CSS 4', 'Three.js', 'Vite', 'Docker', 'nginx'],
    skills: [
      { en: 'Front-end development', ms: 'Pembangunan front-end' },
      { en: 'WebGL and 3D', ms: 'WebGL dan 3D' },
      { en: 'Performance optimisation', ms: 'Pengoptimuman prestasi' },
      { en: 'Containerisation', ms: 'Kontena' },
    ],
    facts: [
      {
        en: 'Single-page site with a real-time 3D hero',
        ms: 'Laman satu halaman dengan hero 3D masa nyata',
      },
      {
        en: 'Containerised deployment with Docker and nginx',
        ms: 'Deployment dalam kontena dengan Docker dan nginx',
      },
      {
        en: '16 automated tests on the front-end scripts',
        ms: '16 ujian automatik pada skrip front-end',
      },
    ],
    status: 'live',
    tint: '#19B5C8',
    url: 'www.tradax.my',
    link: 'https://www.tradax.my/',
    desc: {
      en: 'Corporate website for a Cyberjaya software company, featuring a real-time 3D scene in the hero.',
      ms: 'Laman web korporat untuk syarikat perisian di Cyberjaya, dengan babak 3D masa nyata pada bahagian hero.',
    },
    pictures: { card: 'tradax-card.webp', wide: 'tradax-wide.webp' },
    pages: [
      {
        key: 'home',
        label: { en: 'Home', ms: 'Utama' },
        d: {
          files: [
            { f: 'tradax-home-d1.webp', h: 1800 },
            { f: 'tradax-home-d2.webp', h: 1800 },
            { f: 'tradax-home-d3.webp', h: 1800 },
            { f: 'tradax-home-d4.webp', h: 1173 },
          ],
          cut: false,
        },
        m: {
          files: [
            { f: 'tradax-home-m1.webp', h: 2400 },
            { f: 'tradax-home-m2.webp', h: 2400 },
            { f: 'tradax-home-m3.webp', h: 2400 },
            { f: 'tradax-home-m4.webp', h: 2092 },
          ],
          cut: false,
        },
      },
    ],
  },
  {
    type: 'public',
    key: 'kelopak',
    slug: 'studio-kelopak',
    lane: 'sys',
    name: 'Studio Kelopak',
    kind: { en: 'Order and profit management', ms: 'Sistem pengurusan tempahan dan keuntungan' },
    goal: {
      en: 'Show small business owners what a simple system can answer: who ordered what, who still owes, and what each month actually earned.',
      ms: 'Menunjukkan kepada pemilik perniagaan kecil apa yang boleh dijawab oleh sistem ringkas: siapa tempah apa, siapa belum bayar, dan berapa keuntungan sebenar setiap bulan.',
    },
    role: {
      en: 'Design and development, presented as a demo with sample data.',
      ms: 'Reka bentuk dan pembangunan, dipersembahkan sebagai demo dengan data contoh.',
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'Canvas', 'SVG'],
    skills: [
      { en: 'Dashboard design', ms: 'Reka bentuk dashboard' },
      { en: 'Costing and profit logic', ms: 'Logik kos dan keuntungan' },
      { en: 'Custom charts without a library', ms: 'Carta tersuai tanpa library' },
    ],
    facts: [
      {
        en: 'Dashboard, calendar, order and expense tracking',
        ms: 'Dashboard, kalendar, rekod tempahan dan perbelanjaan',
      },
      { en: 'Profit calculated for every order', ms: 'Keuntungan dikira bagi setiap tempahan' },
      {
        en: 'Product catalogue with a WhatsApp enquiry button',
        ms: 'Katalog produk dengan butang pertanyaan WhatsApp',
      },
    ],
    status: 'demo',
    tint: '#E86AA6',
    url: { en: 'demo · sample data', ms: 'demo · data contoh' },
    desc: {
      en: 'A working demo of a lightweight management system for a florist: orders, outstanding payments and monthly profit at a glance. The shop is fictional.',
      ms: 'Demo berfungsi bagi sistem pengurusan ringkas untuk kedai bunga: tempahan, bayaran tertunggak dan keuntungan bulanan dalam satu paparan. Kedai ini adalah rekaan.',
    },
    pictures: { card: 'kelopak-card.webp', wide: 'kelopak-wide.webp' },
    pages: [
      {
        key: 'dash',
        label: { en: 'Dashboard', ms: 'Dashboard' },
        d: { files: [{ f: 'kelopak-dash-d1.webp', h: 1123 }], cut: false },
        m: { files: [{ f: 'kelopak-dash-m1.webp', h: 1834 }], cut: false },
      },
      {
        key: 'cal',
        label: { en: 'Calendar', ms: 'Kalendar' },
        d: { files: [{ f: 'kelopak-cal-d1.webp', h: 996 }], cut: false },
        m: { files: [{ f: 'kelopak-cal-m1.webp', h: 859 }], cut: false },
      },
      {
        key: 'orders',
        label: { en: 'Orders', ms: 'Tempahan' },
        d: { files: [{ f: 'kelopak-orders-d1.webp', h: 1050 }], cut: false },
        m: { files: [{ f: 'kelopak-orders-m1.webp', h: 1350 }], cut: false },
      },
      {
        key: 'catalog',
        label: { en: 'Catalogue', ms: 'Katalog' },
        d: { files: [{ f: 'kelopak-catalog-d1.webp', h: 1531 }], cut: false },
        m: {
          files: [{ f: 'kelopak-catalog-m1.webp', h: 2400 }, { f: 'kelopak-catalog-m2.webp', h: 2400 }],
          cut: true,
        },
      },
    ],
  },
];
