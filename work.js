/* Haizad portfolio: the work, as content. Every number and tool here was checked against the project itself.
   en = English, ms = Bahasa Melayu. Private clients are described, never named. */
(function () {
  'use strict';

  /* the four kinds of work */
  window.HZ_LANES = [
    {
      id: 'web', name: { en: 'Websites', ms: 'Laman web' },
      line: { en: 'Corporate and campaign websites, designed mobile-first and maintained after launch.', ms: 'Laman web korporat dan kempen, direka mesra telefon dan diselenggara selepas pelancaran.' },
      tools: 'HTML · CSS · JavaScript · Laravel · Tailwind · Three.js'
    },
    {
      id: 'sys', name: { en: 'Business systems', ms: 'Sistem perniagaan' },
      line: { en: 'Payment, approval and staff platforms, including the admin tools behind them.', ms: 'Platform pembayaran, kelulusan dan kakitangan, termasuk alatan pentadbiran di belakangnya.' },
      tools: 'Laravel · Next.js · TypeScript · PostgreSQL · MySQL · Redis · Playwright'
    },
    {
      id: 'link', name: { en: 'Integration', ms: 'Integrasi' },
      line: { en: 'Middleware that connects systems from different vendors into one workflow.', ms: 'Middleware yang menghubungkan sistem daripada vendor berbeza dalam satu aliran kerja.' },
      tools: 'Go · TCP sockets · Windows services'
    },
    {
      id: 'infra', name: { en: 'Infrastructure', ms: 'Infrastruktur' },
      line: { en: 'Virtualisation, sign-in with MFA, backups, and alerts the moment something fails.', ms: 'Virtualisasi, log masuk dengan MFA, backup, dan amaran sebaik sahaja berlaku kegagalan.' },
      tools: 'Hyper-V · Proxmox · Bash · PowerShell · Telegram'
    }
  ];

  /* work with screens you can open */
  window.HZ_WORK = [
    {
      id: 'tingkap', lane: 'web', name: 'Tingkap Travel', st: 'concept', tint: '#3D6FD9',
      kind: { en: 'Travel agency website', ms: 'Laman web agensi pelancongan' },
      url: 'heyyzad.github.io/tingkap-travel', link: 'https://heyyzad.github.io/tingkap-travel/',
      desc: {
        en: 'A fully working concept site for a fictional travel agency, where customers search, filter and compare tour packages on their phone.',
        ms: 'Laman konsep yang berfungsi sepenuhnya untuk agensi pelancongan rekaan, membolehkan pelanggan mencari, menapis dan membandingkan pakej lawatan melalui telefon.'
      },
      goal: {
        en: 'Let customers find, compare and enquire about tour packages from their phone, without having to call the office first.',
        ms: 'Membolehkan pelanggan mencari, membanding dan bertanya tentang pakej lawatan melalui telefon, tanpa perlu menghubungi pejabat terlebih dahulu.'
      },
      role: {
        en: 'Design, content structure and front-end development. The agency, packages and prices are fictional.',
        ms: 'Reka bentuk, struktur kandungan dan pembangunan front-end. Agensi, pakej dan harganya adalah rekaan.'
      },
      stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
      skills: [{ en: 'UI design', ms: 'Reka bentuk UI' }, { en: 'Mobile-first layout', ms: 'Susun atur mesra telefon' }, { en: 'Search and filtering', ms: 'Carian dan penapisan' }, { en: 'Bilingual content', ms: 'Kandungan dwibahasa' }],
      facts: [
        { en: '5 pages, built mobile-first', ms: '5 halaman, dibina mesra telefon' },
        { en: '15 tour packages with pricing and filters', ms: '15 pakej lawatan dengan harga dan penapis' },
        { en: 'Side-by-side comparison of up to 3 packages', ms: 'Perbandingan sehingga 3 pakej secara sebelah-menyebelah' }
      ],
      extra: [
        { en: 'Interactive aircraft-window hero that respects reduced-motion settings', ms: 'Hero interaktif bertemakan tingkap pesawat yang mematuhi tetapan kurang gerakan' }
      ],
      pages: [['home', { en: 'Home', ms: 'Utama' }], ['pakej', { en: 'Packages', ms: 'Pakej' }], ['destinasi', { en: 'Destinations', ms: 'Destinasi' }]]
    },
    {
      id: 'dakap', lane: 'web', name: 'Dakap Care', st: 'concept', tint: '#1E8F93',
      kind: { en: 'Welfare NGO website', ms: 'Laman web NGO kebajikan' },
      url: 'heyyzad.github.io/dakap-care', link: 'https://heyyzad.github.io/dakap-care/',
      desc: {
        en: 'A Malay-language concept site for a fictional welfare NGO, bringing aid requests, donations and volunteering into one place.',
        ms: 'Laman konsep berbahasa Melayu untuk NGO kebajikan rekaan, menghimpunkan permohonan bantuan, sumbangan dan pendaftaran sukarelawan di satu tempat.'
      },
      goal: {
        en: 'Give the community one approachable channel to request aid, donate or volunteer, in the language they use every day.',
        ms: 'Menyediakan satu saluran yang mudah didekati untuk memohon bantuan, menyumbang atau menjadi sukarelawan, dalam bahasa yang digunakan seharian.'
      },
      role: {
        en: 'Design and front-end development. The NGO and its figures are fictional, and the forms are not connected to a backend.',
        ms: 'Reka bentuk dan pembangunan front-end. NGO dan angkanya adalah rekaan, dan borangnya tidak disambungkan kepada sistem backend.'
      },
      stack: ['HTML', 'CSS', 'JavaScript', 'Lucide icons'],
      skills: [{ en: 'UI design', ms: 'Reka bentuk UI' }, { en: 'Form design', ms: 'Reka bentuk borang' }, { en: 'Malay copywriting', ms: 'Penulisan kandungan Bahasa Melayu' }, { en: 'Mobile-first layout', ms: 'Susun atur mesra telefon' }],
      facts: [
        { en: '9 pages, written in Bahasa Melayu', ms: '9 halaman dalam Bahasa Melayu' },
        { en: 'Aid application split into 4 short steps', ms: 'Permohonan bantuan dipecahkan kepada 4 langkah ringkas' },
        { en: 'Campaign pages with a progress bar for each fund', ms: 'Halaman kempen dengan bar kemajuan bagi setiap tabung' }
      ],
      pages: [['home', { en: 'Home', ms: 'Utama' }], ['bantuan', { en: 'Get aid', ms: 'Bantuan' }], ['kempen', { en: 'Campaigns', ms: 'Kempen' }]]
    },
    {
      id: 'arusbina', lane: 'web', name: 'Arusbina Engineering', st: 'concept', tint: '#E8502E',
      kind: { en: 'Engineering company website', ms: 'Laman web syarikat kejuruteraan' },
      url: 'heyyzad.github.io/arusbina-engineering', link: 'https://heyyzad.github.io/arusbina-engineering/',
      desc: {
        en: 'A concept site for a fictional electrical power contractor, structured around the project lifecycle: design, build, test and install.',
        ms: 'Laman konsep untuk kontraktor kuasa elektrik rekaan, distrukturkan mengikut kitaran projek: reka bentuk, bina, uji dan pasang.'
      },
      goal: {
        en: 'Present the contractor\'s services in the order a project actually runs, so buyers can quickly see which stage they need.',
        ms: 'Mempersembahkan perkhidmatan kontraktor mengikut urutan sebenar projek, supaya pembeli dapat mengenal pasti peringkat yang diperlukan dengan cepat.'
      },
      role: {
        en: 'Explored six design directions, then designed and built this one in full. The company and its projects are fictional.',
        ms: 'Meneroka enam hala tuju reka bentuk, kemudian mereka dan membina yang ini sepenuhnya. Syarikat dan projeknya adalah rekaan.'
      },
      stack: ['HTML', 'CSS', 'JavaScript', 'Lucide icons'],
      skills: [{ en: 'Design exploration', ms: 'Penerokaan reka bentuk' }, { en: 'Information architecture', ms: 'Seni bina maklumat' }, { en: 'Filterable project gallery', ms: 'Galeri projek bertapis' }],
      facts: [
        { en: '6 pages, designed and built in full', ms: '6 halaman, direka dan dibina sepenuhnya' },
        { en: 'Services organised by project stage, from design to installation', ms: 'Perkhidmatan disusun mengikut peringkat projek, dari reka bentuk hingga pemasangan' },
        { en: 'Project portfolio filterable by industry', ms: 'Portfolio projek boleh ditapis mengikut industri' }
      ],
      pages: [['home', { en: 'Home', ms: 'Utama' }], ['solutions', { en: 'Solutions', ms: 'Solusi' }], ['projects', { en: 'Projects', ms: 'Projek' }]]
    },
    {
      id: 'wakaf', lane: 'sys', name: 'Global Wakaf', st: 'live', tint: '#2FA35B',
      kind: { en: 'Waqf donation portal', ms: 'Portal sumbangan wakaf' },
      url: 'globalwakafalquran.org', link: 'https://globalwakafalquran.org/',
      desc: {
        en: 'A live platform for funding Quran printing: donors choose a translation and the number of copies, then pay online.',
        ms: 'Platform yang sedang beroperasi untuk mewakafkan cetakan Al-Quran: penderma memilih terjemahan dan bilangan naskhah, kemudian membayar secara dalam talian.'
      },
      goal: {
        en: 'Make it simple for anyone to fund translated Qurans online, with every payment recorded exactly once.',
        ms: 'Memudahkan sesiapa sahaja mewakafkan Al-Quran terjemahan secara dalam talian, dengan setiap bayaran direkodkan tepat sekali.'
      },
      role: {
        en: 'Built the main WordPress site and most of the donation application (the Donate tab), plus SEO and two custom WordPress plugins.',
        ms: 'Membina laman utama WordPress dan sebahagian besar aplikasi sumbangan (tab Wakaf), serta kerja SEO dan dua plugin WordPress khas.'
      },
      stack: ['WordPress', 'Laravel 12', 'PHP 8.3', 'MySQL 8', 'Redis', 'Tailwind CSS', 'Alpine.js', 'Docker', 'GitHub Actions'],
      skills: [{ en: 'Payment integration', ms: 'Integrasi pembayaran' }, { en: 'Data privacy and retention', ms: 'Privasi dan penyimpanan data' }, { en: 'Background processing', ms: 'Pemprosesan latar' }, { en: 'Automated testing', ms: 'Ujian automatik' }, { en: 'SEO', ms: 'SEO' }],
      facts: [
        { en: 'Each payment is recorded once, even if the payment provider reports it twice', ms: 'Setiap bayaran direkodkan sekali sahaja, walaupun penyedia pembayaran melaporkannya dua kali' },
        { en: 'Records of donors who never paid are deleted after 90 days', ms: 'Rekod penderma yang tidak membuat bayaran dipadam selepas 90 hari' },
        { en: 'Amounts are calculated on the server, never trusted from the browser', ms: 'Jumlah dikira di server, tidak sekali-kali diambil daripada pelayar' }
      ],
      extra: [
        { en: 'Around 75 automated tests covering the payment flow', ms: 'Kira-kira 75 ujian automatik meliputi aliran pembayaran' },
        { en: 'Daily donation summary delivered to Telegram each morning', ms: 'Ringkasan sumbangan harian dihantar ke Telegram setiap pagi' }
      ],
      pages: [['site', { en: 'Home', ms: 'Utama' }], ['home', { en: 'Donate', ms: 'Wakaf' }]]
    },
    {
      id: 'tradax', lane: 'web', name: 'Tradax', st: 'live', tint: '#19B5C8',
      kind: { en: 'Corporate website', ms: 'Laman web korporat' },
      url: 'www.tradax.my', link: 'https://www.tradax.my/',
      desc: {
        en: 'Corporate website for a Cyberjaya software company, featuring a real-time 3D scene in the hero.',
        ms: 'Laman web korporat untuk syarikat perisian di Cyberjaya, dengan babak 3D masa nyata pada bahagian hero.'
      },
      goal: {
        en: 'Position the company as a product business grounded in real delivery work, with its products already in production.',
        ms: 'Memposisikan syarikat sebagai perniagaan produk yang lahir daripada pengalaman penyampaian sebenar, dengan produknya sudah beroperasi.'
      },
      role: {
        en: 'Development: the Laravel templates, the 3D hero scene and the Docker deployment.',
        ms: 'Pembangunan: templat Laravel, babak 3D pada hero dan deployment menggunakan Docker.'
      },
      stack: ['Laravel 11', 'PHP 8.3', 'Blade', 'Tailwind CSS 4', 'Three.js', 'Vite', 'Docker', 'nginx'],
      skills: [{ en: 'Front-end development', ms: 'Pembangunan front-end' }, { en: 'WebGL and 3D', ms: 'WebGL dan 3D' }, { en: 'Performance optimisation', ms: 'Pengoptimuman prestasi' }, { en: 'Containerisation', ms: 'Kontena' }],
      facts: [
        { en: 'Single-page site with a real-time 3D hero', ms: 'Laman satu halaman dengan hero 3D masa nyata' },
        { en: 'Containerised deployment with Docker and nginx', ms: 'Deployment dalam kontena dengan Docker dan nginx' },
        { en: '16 automated tests on the front-end scripts', ms: '16 ujian automatik pada skrip front-end' }
      ],
      pages: [['home', { en: 'Home', ms: 'Utama' }]]
    },
    {
      id: 'kelopak', lane: 'sys', name: 'Studio Kelopak', st: 'demo', tint: '#E86AA6',
      kind: { en: 'Order and profit management', ms: 'Sistem pengurusan tempahan dan keuntungan' },
      url: { en: 'demo · sample data', ms: 'demo · data contoh' }, link: '',
      desc: {
        en: 'A working demo of a lightweight management system for a florist: orders, outstanding payments and monthly profit at a glance. The shop is fictional.',
        ms: 'Demo berfungsi bagi sistem pengurusan ringkas untuk kedai bunga: tempahan, bayaran tertunggak dan keuntungan bulanan dalam satu paparan. Kedai ini adalah rekaan.'
      },
      goal: {
        en: 'Show small business owners what a simple system can answer: who ordered what, who still owes, and what each month actually earned.',
        ms: 'Menunjukkan kepada pemilik perniagaan kecil apa yang boleh dijawab oleh sistem ringkas: siapa tempah apa, siapa belum bayar, dan berapa keuntungan sebenar setiap bulan.'
      },
      role: {
        en: 'Design and development, presented as a demo with sample data.',
        ms: 'Reka bentuk dan pembangunan, dipersembahkan sebagai demo dengan data contoh.'
      },
      stack: ['HTML', 'CSS', 'JavaScript', 'Canvas', 'SVG'],
      skills: [{ en: 'Dashboard design', ms: 'Reka bentuk dashboard' }, { en: 'Costing and profit logic', ms: 'Logik kos dan keuntungan' }, { en: 'Custom charts without a library', ms: 'Carta tersuai tanpa library' }],
      facts: [
        { en: 'Dashboard, calendar, order and expense tracking', ms: 'Dashboard, kalendar, rekod tempahan dan perbelanjaan' },
        { en: 'Profit calculated for every order', ms: 'Keuntungan dikira bagi setiap tempahan' },
        { en: 'Product catalogue with a WhatsApp enquiry button', ms: 'Katalog produk dengan butang pertanyaan WhatsApp' }
      ],
      pages: [['dash', { en: 'Dashboard', ms: 'Dashboard' }], ['cal', { en: 'Calendar', ms: 'Kalendar' }], ['orders', { en: 'Orders', ms: 'Tempahan' }], ['catalog', { en: 'Catalogue', ms: 'Katalog' }]]
    }
  ];

  /* internal work: each one explains how it works; some also show demo screens or a test run */
  window.HZ_PRIV = [
    {
      id: 'infra', lane: 'infra', vis: 'vm',
      name: { en: 'Servers and VMs', ms: 'Server dan VM' },
      kind: { en: 'Rail operator, as part of a contractor team', ms: 'Pengendali rel, sebagai sebahagian pasukan kontraktor' },
      goal: {
        en: 'Build the staging environment for the IT backbone of a rail control system (identity, MFA, monitoring, logging and backup) as a fully documented rehearsal for production.',
        ms: 'Membina persekitaran staging bagi tulang belakang IT sistem kawalan rel (identiti, MFA, pemantauan, log dan backup) sebagai latihan yang didokumenkan sepenuhnya sebelum production.'
      },
      role: {
        en: 'Built one of the two hosts and six of the eight virtual machines, ran the test plans and wrote the runbooks. The team lead built the database and antivirus servers.',
        ms: 'Membina satu daripada dua hos dan enam daripada lapan mesin maya, melaksanakan pelan ujian dan menulis runbook. Ketua pasukan membina server pangkalan data dan antivirus.'
      },
      stack: ['Hyper-V', 'Windows Server 2025', 'Proxmox', 'iSCSI + MPIO', 'Samba AD', 'FortiAuthenticator', 'RADIUS', 'TACACS+', 'SAML SSO', 'OpManager', 'Veeam', 'PowerShell'],
      skills: [{ en: 'Virtualisation', ms: 'Virtualisasi' }, { en: 'Proof of concept', ms: 'Bukti konsep (POC)' }, { en: 'SSO and MFA', ms: 'SSO dan MFA' }, { en: 'Backup and recovery', ms: 'Backup dan pemulihan' }, { en: 'Runbooks', ms: 'Runbook' }],
      facts: [
        { en: 'Two-node failover cluster on multipath shared storage, lab-tested against a cut path, a node crash and a storage handover: all passed', ms: 'Kluster failover dua nod pada storan kongsi berbilang laluan, diuji di makmal untuk laluan terputus, nod gagal dan serahan storan: semuanya lulus' },
        { en: '8 virtual machines across two hosts in staging. I built six: two directory servers, MFA sign-in, monitoring, logging and backup', ms: '8 mesin maya merentasi dua hos di staging. Enam dibina oleh saya: dua server direktori, log masuk MFA, pemantauan, log dan backup' },
        { en: 'Proxmox proof of concept for MFA on servers and network switches: 57 of 66 test cases passed, 9 pending', ms: 'Bukti konsep di Proxmox untuk MFA pada server dan suis rangkaian: 57 daripada 66 kes ujian lulus, 9 belum dijalankan' },
        { en: 'Daily backups of 5 virtual machines, with file-level and full-server restores tested', ms: 'Backup harian untuk 5 mesin maya, dengan pemulihan peringkat fail dan server penuh diuji' },
        { en: 'High-availability database pair proven as a proof of concept, with switch-over tested', ms: 'Bukti konsep pasangan pangkalan data ketersediaan tinggi, dengan pertukaran diuji' },
        { en: '12 runbooks, every step written as what, why, action and check', ms: '12 runbook, setiap langkah ditulis sebagai apa, kenapa, tindakan dan semakan' }
      ],
      flow: [
        { t: { en: 'Two hosts', ms: 'Dua hos' }, d: { en: 'Two Hyper-V hosts run the service machines. In production they form a single cluster.', ms: 'Dua hos Hyper-V menjalankan mesin servis. Di production, kedua-duanya membentuk satu kluster.' } },
        { t: { en: 'Multipath storage', ms: 'Storan berbilang laluan' }, d: { en: 'Disks sit on shared storage reached over two independent paths, so a single cable or switch can fail without an outage.', ms: 'Cakera berada pada storan kongsi melalui dua laluan berasingan, jadi kegagalan satu kabel atau suis tidak menjejaskan operasi.' } },
        { t: { en: 'Central directory', ms: 'Direktori berpusat' }, d: { en: 'Every system authenticates against the same directory.', ms: 'Setiap sistem mengesahkan log masuk melalui direktori yang sama.' } },
        { t: { en: 'MFA', ms: 'MFA' }, d: { en: 'An MFA server requires approval on a phone before access is granted.', ms: 'Server MFA memerlukan pengesahan di telefon sebelum akses diberikan.' } },
        { t: { en: 'Monitor and protect', ms: 'Pantau dan lindungi' }, d: { en: 'Monitoring and central logging cover the whole stack. Backups run nightly and restores are tested.', ms: 'Pemantauan dan log berpusat meliputi keseluruhan sistem. Backup berjalan setiap malam dan pemulihan diuji.' } }
      ]
    },
    {
      id: 'care', lane: 'infra', vis: 'alert',
      run: [
        '$ bash tests/run-tests.sh',
        '== 7. disk alert, reminder, resolved',
        '  PASS resolved with duration',
        '== 10. nginx 5xx burst, hostile log content',
        '  PASS hostile log content not executed',
        '== 11. SSH logins, brute force, sudo, OOM',
        '  PASS brute force alert with top IP',
        '== 12. Telegram down: events queued',
        '  PASS queued event delivered later',
        '== 14. config cannot execute code',
        '  PASS config not executed',
        'RESULT: 69 passed, 0 failed'
      ],
      runNote: { en: 'Run on 18 December 2026 in an isolated Ubuntu container against a mock Telegram endpoint, so no real messages were sent. Abridged from 69 checks.', ms: 'Dijalankan pada 18 Disember 2026 dalam kontena Ubuntu terasing dengan endpoint Telegram tiruan, jadi tiada mesej sebenar dihantar. Diringkaskan daripada 69 semakan.' },
      name: { en: 'Server care', ms: 'Penjagaan server' },
      kind: { en: 'Production Linux servers', ms: 'Server Linux production' },
      goal: {
        en: 'Detect server issues before customers notice them, and keep every system patched without disruption.',
        ms: 'Mengesan masalah server sebelum pelanggan menyedarinya, dan memastikan setiap sistem sentiasa dikemas kini tanpa gangguan.'
      },
      role: {
        en: 'Wrote the health-alert script and its test suite, deployed it to three servers, and carried out the security patching and clean-up.',
        ms: 'Menulis skrip amaran kesihatan dan set ujiannya, memasangnya pada tiga server, serta melaksanakan kemas kini keselamatan dan pembersihan.'
      },
      why: {
        en: 'A script rather than Grafana: the requirement was alerting, not a dashboard to watch. A script exposes no ports, adds no web interface to secure, and covers the security checks as well. Graphs can be added later if needed.',
        ms: 'Skrip, bukan Grafana: keperluannya ialah amaran, bukan dashboard untuk dipantau. Skrip tidak membuka sebarang port, tiada antara muka web yang perlu dilindungi, dan turut meliputi semakan keselamatan. Graf boleh ditambah kemudian jika perlu.'
      },
      stack: ['Bash', 'cron', 'Telegram Bot API', 'systemd', 'Docker', 'nginx', 'fail2ban'],
      skills: [{ en: 'Monitoring and alerting', ms: 'Pemantauan dan amaran' }, { en: 'Shell scripting', ms: 'Skrip shell' }, { en: 'Linux administration', ms: 'Pentadbiran Linux' }, { en: 'Security monitoring', ms: 'Pemantauan keselamatan' }, { en: 'Patch management', ms: 'Pengurusan patch' }],
      facts: [
        { en: '139 security updates applied after repairing a stuck package manager', ms: '139 kemas kini keselamatan dipasang selepas membaiki pengurus pakej yang tersekat' },
        { en: 'Checks every 5 minutes, with Telegram alerts and recovery notices', ms: 'Semakan setiap 5 minit, dengan amaran Telegram dan notis pemulihan' },
        { en: '102.6 GB of disk space reclaimed by clearing obsolete backups', ms: '102.6 GB ruang cakera diperoleh semula dengan membuang backup lama' }
      ],
      extra: [
        { en: 'Daily 08:00 summary: certificate expiry, pending updates and reboot status', ms: 'Ringkasan harian pada 08:00: tamat tempoh sijil, kemas kini tertunggak dan status reboot' },
        { en: 'Alerts repeat at most once an hour, then confirm when resolved', ms: 'Amaran diulang paling kerap sejam sekali, kemudian disahkan apabila selesai' }
      ],
      flow: [
        { t: { en: 'Every 5 minutes', ms: 'Setiap 5 minit' }, d: { en: 'A scheduled job checks CPU, memory, disk, services, containers, website availability and sign-ins.', ms: 'Tugasan berjadual menyemak CPU, memori, cakera, servis, kontena, ketersediaan laman web dan log masuk.' } },
        { t: { en: 'Detect change', ms: 'Kesan perubahan' }, d: { en: 'Results are compared with the previous run, so only real changes are reported.', ms: 'Keputusan dibandingkan dengan semakan sebelumnya, jadi hanya perubahan sebenar dilaporkan.' } },
        { t: { en: 'Alert', ms: 'Amaran' }, d: { en: 'A Telegram message states what happened, on which server, with the figures.', ms: 'Mesej Telegram menyatakan apa yang berlaku, di server mana, berserta angkanya.' } },
        { t: { en: 'Resolved', ms: 'Selesai' }, d: { en: 'When the issue clears, it confirms recovery and how long the issue lasted.', ms: 'Apabila masalah selesai, ia mengesahkan pemulihan dan tempoh masalah berlaku.' } },
        { t: { en: 'Morning summary', ms: 'Ringkasan pagi' }, d: { en: 'At 08:00: certificate expiry, pending updates and whether a reboot is required.', ms: 'Pada 08:00: tamat tempoh sijil, kemas kini tertunggak dan sama ada reboot diperlukan.' } }
      ]
    },
    {
      id: 'dash', lane: 'infra',
      name: { en: 'Rail operations dashboards', ms: 'Dashboard operasi rel' },
      kind: { en: 'Rail operator, as part of a contractor team', ms: 'Pengendali rel, sebagai sebahagian pasukan kontraktor' },
      goal: {
        en: 'Turn raw monitoring data into dashboards the operations team can read at a glance: which system, which rack, and what needs attention.',
        ms: 'Menukar data pemantauan mentah kepada dashboard yang boleh dibaca sekilas oleh pasukan operasi: sistem mana, rak mana dan apa yang perlu diberi perhatian.'
      },
      role: {
        en: 'Designed and built the custom widgets, plus a script that regenerates every dashboard from a single layout file.',
        ms: 'Mereka dan membina widget khas, serta skrip yang menjana semula setiap dashboard daripada satu fail susun atur.'
      },
      stack: ['OpManager', 'HTML', 'CSS', 'JavaScript', 'Node.js', 'Playwright'],
      skills: [{ en: 'Dashboard design', ms: 'Reka bentuk dashboard' }, { en: 'Monitoring', ms: 'Pemantauan' }, { en: 'Reproducible builds', ms: 'Binaan boleh ulang' }],
      facts: [
        { en: '22 dashboards with 94 widgets', ms: '22 dashboard dengan 94 widget' },
        { en: 'Every dashboard regenerated from one layout file', ms: 'Setiap dashboard dijana semula daripada satu fail susun atur' },
        { en: 'Running in staging ahead of the production rollout', ms: 'Beroperasi di staging sebelum pelaksanaan production' }
      ],
      flow: [
        { t: { en: 'Devices report', ms: 'Peranti melapor' }, d: { en: 'Servers and network devices report their status to the monitoring platform.', ms: 'Server dan peranti rangkaian melaporkan status kepada platform pemantauan.' } },
        { t: { en: 'Widgets render', ms: 'Widget memapar' }, d: { en: 'Custom widgets present that data by system, by rack and by alarm.', ms: 'Widget khas memaparkan data itu mengikut sistem, rak dan penggera.' } },
        { t: { en: 'One layout file', ms: 'Satu fail susun atur' }, d: { en: 'A single layout file defines where each widget sits, so all 22 dashboards are built consistently every time.', ms: 'Satu fail susun atur menentukan kedudukan setiap widget, jadi kesemua 22 dashboard dibina secara konsisten setiap kali.' } }
      ]
    },
    {
      id: 'link', lane: 'link',
      run: [
        '$ go test ./...',
        'ok   middleware/internal/config        5.9s',
        'ok   middleware/internal/deadletter    3.4s',
        'ok   middleware/internal/dedup         4.0s',
        'ok   middleware/internal/health        3.4s',
        'ok   middleware/internal/listener      3.3s',
        'ok   middleware/internal/mapping       2.7s',
        'ok   middleware/internal/orchestrator  2.7s',
        'ok   middleware/internal/parser        1.6s',
        'ok   middleware/internal/queue         2.0s',
        'ok   4 more packages',
        '106 tests passed, 0 failed'
      ],
      runNote: { en: 'Run on 18 December 2026. Abridged: all 13 packages passed.', ms: 'Dijalankan pada 18 Disember 2026. Diringkaskan: kesemua 13 pakej lulus.' },
      name: { en: 'Door access to CCTV link', ms: 'Integrasi akses pintu ke CCTV' },
      kind: { en: 'Integration between two vendors\' systems', ms: 'Integrasi sistem daripada dua vendor' },
      goal: {
        en: 'Make a door access system and a CCTV system from different vendors work together: when a door is forced open, the cameras respond automatically.',
        ms: 'Membolehkan sistem akses pintu dan sistem CCTV daripada vendor berbeza berfungsi bersama: apabila pintu dibuka secara paksa, kamera bertindak balas secara automatik.'
      },
      role: {
        en: 'Designed and developed the Go middleware, its test suite, and the handover and rollback documentation.',
        ms: 'Mereka dan membangunkan middleware Go, set ujiannya, serta dokumentasi serahan dan rollback.'
      },
      stack: ['Go 1.26', 'TCP sockets', 'bbolt', 'Windows service'],
      skills: [{ en: 'Systems integration', ms: 'Integrasi sistem' }, { en: 'Go', ms: 'Go' }, { en: 'Network protocols', ms: 'Protokol rangkaian' }, { en: 'Queueing and retries', ms: 'Baris gilir dan cubaan semula' }, { en: 'On-site testing', ms: 'Ujian di tapak' }],
      facts: [
        { en: 'Forced-door events trigger a camera response automatically', ms: 'Peristiwa pintu dibuka paksa mencetuskan tindak balas kamera secara automatik' },
        { en: '106 automated tests', ms: '106 ujian automatik' },
        { en: 'Verified on site, May 2026', ms: 'Disahkan di tapak, Mei 2026' }
      ],
      extra: [
        { en: 'Active-standby deployment across two servers', ms: 'Deployment aktif-siap sedia merentasi dua server' },
        { en: 'Door-to-camera rules kept in one editable mapping table', ms: 'Peraturan pintu ke kamera disimpan dalam satu jadual pemetaan yang boleh disunting' }
      ],
      flow: [
        { t: { en: 'Door event', ms: 'Peristiwa pintu' }, d: { en: 'The access control system pushes each event to the middleware over a TCP socket.', ms: 'Sistem kawalan akses menghantar setiap peristiwa kepada middleware melalui soket TCP.' } },
        { t: { en: 'Filter', ms: 'Tapis' }, d: { en: 'Events are parsed, status noise is discarded and duplicates within 5 seconds are removed.', ms: 'Peristiwa dihuraikan, mesej status diabaikan dan pendua dalam tempoh 5 saat dibuang.' } },
        { t: { en: 'Map', ms: 'Petakan' }, d: { en: 'An editable mapping table turns each door and event into a keyword for the camera system. It reloads every 30 seconds.', ms: 'Jadual pemetaan yang boleh disunting menukar setiap pintu dan peristiwa kepada kata kunci untuk sistem kamera. Ia dimuat semula setiap 30 saat.' } },
        { t: { en: 'Queue', ms: 'Baris gilir' }, d: { en: 'Keywords wait in a queue. Events older than 60 seconds are dropped and failed deliveries are retried.', ms: 'Kata kunci menunggu dalam baris gilir. Peristiwa melebihi 60 saat dibuang dan penghantaran yang gagal dicuba semula.' } },
        { t: { en: 'Camera system', ms: 'Sistem kamera' }, d: { en: 'The keyword is delivered, failing over to a backup server if needed, and the cameras raise an alarm, pop-up or recording.', ms: 'Kata kunci dihantar, dengan peralihan ke server sandaran jika perlu, dan kamera mencetuskan penggera, pop-up atau rakaman.' } }
      ]
    },
    {
      id: 'recon', lane: 'sys',
      name: { en: 'Payment matching platform', ms: 'Platform padanan pembayaran' },
      kind: { en: 'For a payment company', ms: 'Untuk sebuah syarikat pembayaran' },
      goal: {
        en: 'Prove every day, for every payment channel, that three records agree: the company\'s transactions, the provider\'s report and the bank statement. The platform never moves money.',
        ms: 'Membuktikan setiap hari, bagi setiap saluran pembayaran, bahawa tiga rekod sepadan: transaksi syarikat, laporan penyedia dan penyata bank. Platform ini tidak menggerakkan sebarang wang.'
      },
      role: {
        en: 'Contributor to the matching rules, review screens, test suite and releases.',
        ms: 'Menyumbang kepada peraturan padanan, skrin semakan, set ujian dan keluaran.'
      },
      stack: ['Laravel 13', 'PHP 8.4', 'MySQL 8', 'Redis', 'Docker', 'PHPUnit', 'Playwright'],
      skills: [{ en: 'Payment reconciliation', ms: 'Penyesuaian pembayaran' }, { en: 'Data matching', ms: 'Padanan data' }, { en: 'Automated testing', ms: 'Ujian automatik' }, { en: 'Release management', ms: 'Pengurusan keluaran' }],
      facts: [
        { en: 'Three-way matching of every payment against the provider report and the bank statement', ms: 'Padanan tiga hala bagi setiap bayaran dengan laporan penyedia dan penyata bank' },
        { en: 'Protected by more than 3,000 automated tests', ms: 'Dilindungi lebih 3,000 ujian automatik' },
        { en: 'In production, with releases through December 2026', ms: 'Dalam production, dengan keluaran sehingga Disember 2026' }
      ],
      extra: [
        { en: 'Conflicting matches always go to a person to decide', ms: 'Padanan yang bercanggah sentiasa diputuskan oleh penyemak' },
        { en: 'Every release ships with documented rollback steps', ms: 'Setiap keluaran disertakan langkah rollback yang didokumenkan' }
      ],
      flow: [
        { t: { en: 'Import', ms: 'Import' }, d: { en: 'Operations staff upload the bank statement and the provider\'s file.', ms: 'Staf operasi memuat naik penyata bank dan fail penyedia.' } },
        { t: { en: 'Snapshot', ms: 'Salinan' }, d: { en: 'The company\'s payment records are captured as a fixed snapshot.', ms: 'Rekod pembayaran syarikat disalin sebagai satu salinan tetap.' } },
        { t: { en: 'Match', ms: 'Padan' }, d: { en: 'Each payment is checked on both sides: same transaction, same amount, and whether the funds reached the bank.', ms: 'Setiap bayaran disemak di kedua-dua pihak: transaksi sama, jumlah sama, dan sama ada dana telah masuk ke bank.' } },
        { t: { en: 'Classify', ms: 'Klasifikasi' }, d: { en: 'Every row receives a defined status such as matched, amount mismatch or duplicate.', ms: 'Setiap baris diberi status yang ditetapkan seperti sepadan, jumlah tidak sepadan atau pendua.' } },
        { t: { en: 'Review and export', ms: 'Semak dan eksport' }, d: { en: 'Conflicts are decided by a person, and the results are exported to Excel.', ms: 'Percanggahan diputuskan oleh penyemak, dan hasilnya dieksport ke Excel.' } }
      ]
    },
    {
      id: 'permit', lane: 'sys',
      screens: [{f: 'permit-s1-d.webp',w: 1440,h: 900,dev: 'd',cap: {en: 'Admin dashboard: applications by stage',ms: 'Papan pemuka admin: permohonan mengikut peringkat'}},{f: 'permit-s2-d.webp',w: 1440,h: 900,dev: 'd',cap: {en: 'Approval queue',ms: 'Senarai permohonan menunggu kelulusan'}},{f: 'permit-s3-d.webp',w: 1440,h: 1325,dev: 'd',cap: {en: 'Application review, ready for a decision',ms: 'Semakan permohonan, sedia untuk keputusan'}},{f: 'permit-s4-m.webp',w: 780,h: 1688,dev: 'm',cap: {en: 'Approver dashboard on mobile',ms: 'Papan pemuka pelulus di telefon'}}],
      name: { en: 'Permit approval system', ms: 'Sistem kelulusan permit' },
      kind: { en: 'For a state authority', ms: 'Untuk sebuah pihak berkuasa negeri' },
      goal: {
        en: 'Replace paper applications with a single online workflow: apply, verify, approve, and receive the approval letter by email.',
        ms: 'Menggantikan permohonan kertas dengan satu aliran kerja dalam talian: mohon, sahkan, lulus, dan terima surat kelulusan melalui e-mel.'
      },
      role: {
        en: 'Development across the application form, the verification and approval screens, letter generation and end-to-end tests.',
        ms: 'Pembangunan merangkumi borang permohonan, skrin pengesahan dan kelulusan, penjanaan surat serta ujian hujung ke hujung.'
      },
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL', 'TypeORM', 'Tailwind CSS 4', 'Playwright', 'Docker'],
      skills: [{ en: 'Workflow design', ms: 'Reka bentuk aliran kerja' }, { en: 'Role-based access control', ms: 'Kawalan akses berasaskan peranan' }, { en: 'PDF generation and email', ms: 'Penjanaan PDF dan e-mel' }, { en: 'End-to-end testing', ms: 'Ujian hujung ke hujung' }, { en: 'Data privacy', ms: 'Privasi data' }],
      facts: [
        { en: 'Four roles in one workflow: applicant, verifier, approver and admin', ms: 'Empat peranan dalam satu aliran kerja: pemohon, pengesah, pelulus dan admin' },
        { en: 'Approval letters generated as PDF and emailed automatically', ms: 'Surat kelulusan dijana sebagai PDF dan dihantar melalui e-mel secara automatik' },
        { en: '86 end-to-end tests', ms: '86 ujian hujung ke hujung' }
      ],
      extra: [
        { en: 'Emails exclude IC numbers, phone numbers and addresses', ms: 'E-mel tidak mengandungi nombor kad pengenalan, nombor telefon dan alamat' },
        { en: 'Separate audit trails for sign-ins and admin actions', ms: 'Jejak audit berasingan untuk log masuk dan tindakan admin' }
      ],
      flow: [
        { t: { en: 'Apply', ms: 'Mohon' }, d: { en: 'Applicants complete a 3-step form and attach 2 supporting documents.', ms: 'Pemohon melengkapkan borang 3 langkah dan melampirkan 2 dokumen sokongan.' } },
        { t: { en: 'Verify', ms: 'Sahkan' }, d: { en: 'A verifier reviews the application and marks it complete.', ms: 'Pengesah menyemak permohonan dan menandakannya lengkap.' } },
        { t: { en: 'Approve', ms: 'Lulus' }, d: { en: 'An approver approves or rejects it, and every action is recorded.', ms: 'Pelulus meluluskan atau menolaknya, dan setiap tindakan direkodkan.' } },
        { t: { en: 'Letter', ms: 'Surat' }, d: { en: 'The approval letter is generated as a PDF and emailed to the applicant.', ms: 'Surat kelulusan dijana sebagai PDF dan dihantar kepada pemohon melalui e-mel.' } }
      ]
    },
    {
      id: 'intranet', lane: 'sys',
      screens: [{f: 'intranet-s1-d.webp',w: 1440,h: 1606,dev: 'd',cap: {en: 'Home: announcements, events, documents and quick links',ms: 'Laman utama: pengumuman, acara, dokumen dan pautan pantas'}},{f: 'intranet-s2-d.webp',w: 1440,h: 1488,dev: 'd',cap: {en: 'Document centre with categories and search',ms: 'Pusat dokumen dengan kategori dan carian'}},{f: 'intranet-s3-d.webp',w: 1440,h: 1800,dev: 'd',cap: {en: 'Staff directory with location and unit filters',ms: 'Direktori kakitangan dengan penapis lokasi dan unit'}},{f: 'intranet-s4-m.webp',w: 780,h: 3600,dev: 'm',cap: {en: 'Home on mobile',ms: 'Laman utama di telefon'}}],
      name: { en: 'Staff intranet rebuild', ms: 'Pembangunan semula intranet kakitangan' },
      kind: { en: 'For a government department, through a partner company', ms: 'Untuk sebuah jabatan kerajaan, melalui syarikat rakan kongsi' },
      goal: {
        en: 'Rebuild a staff-only intranet for announcements, documents and new-staff onboarding, with properly governed user accounts.',
        ms: 'Membangunkan semula intranet khas kakitangan untuk pengumuman, dokumen dan panduan staf baharu, dengan pengurusan akaun pengguna yang teratur.'
      },
      role: {
        en: 'Building the custom theme and plugins, the migration scripts for the legacy data, and the automated tests.',
        ms: 'Membina tema dan plugin khas, skrip pemindahan data lama, serta ujian automatik.'
      },
      stack: ['WordPress', 'PHP 8.3', 'MariaDB', 'Docker', 'PHPUnit', 'Playwright', 'axe-core'],
      skills: [{ en: 'Custom WordPress development', ms: 'Pembangunan WordPress khas' }, { en: 'Account security', ms: 'Keselamatan akaun' }, { en: 'Data migration', ms: 'Migrasi data' }, { en: 'Accessibility (WCAG)', ms: 'Kebolehcapaian (WCAG)' }, { en: 'Automated testing', ms: 'Ujian automatik' }],
      facts: [
        { en: 'Around 1,000 staff accounts to migrate from the legacy portal', ms: 'Kira-kira 1,000 akaun kakitangan untuk dipindahkan dari portal lama' },
        { en: 'Colour contrast meets WCAG 2.1 AA, verified with axe', ms: 'Kontras warna mematuhi WCAG 2.1 AA, disahkan dengan axe' },
        { en: '625 PHP tests and 181 browser tests', ms: '625 ujian PHP dan 181 ujian pelayar' }
      ],
      extra: [
        { en: 'Inactive accounts can be disabled automatically, with a reactivation request flow', ms: 'Akaun tidak aktif boleh dinyahaktifkan secara automatik, dengan aliran permohonan pengaktifan semula' },
        { en: 'Every requirement is traced to the tests that verify it', ms: 'Setiap keperluan dijejaki kepada ujian yang mengesahkannya' }
      ],
      flow: [
        { t: { en: 'Sign in', ms: 'Log masuk' }, d: { en: 'Staff sign in. No content is visible without an account.', ms: 'Kakitangan log masuk. Tiada kandungan boleh dilihat tanpa akaun.' } },
        { t: { en: 'Access', ms: 'Akses' }, d: { en: 'Announcements, documents and onboarding material for new staff.', ms: 'Pengumuman, dokumen dan bahan panduan untuk staf baharu.' } },
        { t: { en: 'Govern accounts', ms: 'Urus akaun' }, d: { en: 'Admins manage accounts: sign-in limits, MFA, and automatic deactivation of unused accounts.', ms: 'Admin mengurus akaun: had log masuk, MFA, dan penyahaktifan automatik akaun yang tidak digunakan.' } },
        { t: { en: 'Migrate', ms: 'Migrasi' }, d: { en: 'Scripts migrate content and staff accounts from the legacy portal.', ms: 'Skrip memindahkan kandungan dan akaun kakitangan dari portal lama.' } }
      ]
    },
    {
      id: 'portal', lane: 'web',
      name: { en: 'Government website care', ms: 'Penyelenggaraan laman web kerajaan' },
      kind: { en: 'For government departments, through a partner company', ms: 'Untuk jabatan kerajaan, melalui syarikat rakan kongsi' },
      goal: {
        en: 'Keep two government department websites secure, fast and up to date.',
        ms: 'Memastikan dua laman web jabatan kerajaan kekal selamat, pantas dan terkini.'
      },
      role: {
        en: 'Ongoing maintenance, security remediation, and preparing both sites to move to a new server.',
        ms: 'Penyelenggaraan berterusan, pemulihan keselamatan, dan persediaan memindahkan kedua-dua laman ke server baharu.'
      },
      stack: ['WordPress', 'PHP', 'Apache', 'Linux'],
      skills: [{ en: 'Website maintenance', ms: 'Penyelenggaraan laman web' }, { en: 'Malware remediation', ms: 'Pembersihan malware' }, { en: 'Performance optimisation', ms: 'Pengoptimuman prestasi' }],
      facts: [
        { en: 'Homepage transfer size cut by 81% (269 KB to 51 KB) by enabling compression', ms: 'Saiz muat turun laman utama dikurangkan 81% (269 KB kepada 51 KB) dengan mengaktifkan pemampatan' },
        { en: 'Malicious files removed over four clean-up rounds, with the site then verified clean', ms: 'Fail berniat jahat dibuang dalam empat pusingan pembersihan, kemudian laman disahkan bersih' },
        { en: 'Contract renewed for 12 months', ms: 'Kontrak diperbaharui selama 12 bulan' }
      ],
      extra: [
        { en: 'Move to virtual machines in the government\'s shared data centre (PDSA) planned for January 2027', ms: 'Pemindahan ke mesin maya di Pusat Data Sektor Awam (PDSA) dirancang pada Januari 2027' }
      ],
      flow: [
        { t: { en: 'Monitor', ms: 'Pantau' }, d: { en: 'The sites are checked for errors, unexpected changes and files that should not be there.', ms: 'Laman disemak untuk ralat, perubahan luar jangka dan fail yang tidak sepatutnya wujud.' } },
        { t: { en: 'Remediate', ms: 'Pulihkan' }, d: { en: 'Malicious files were removed, the entry point closed and the site scanned again.', ms: 'Fail berniat jahat dibuang, punca kemasukan ditutup dan laman diimbas semula.' } },
        { t: { en: 'Optimise', ms: 'Optimumkan' }, d: { en: 'Compression was enabled, making the homepage 81% smaller to download.', ms: 'Pemampatan diaktifkan, menjadikan laman utama 81% lebih kecil untuk dimuat turun.' } }
      ]
    }
  ];
})();
