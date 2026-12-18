/* ============================================================================
   FILE 1: ISI KONTEN PORTOFOLIO BUILTBYL (src/content.js)
   ----------------------------------------------------------------------------
   Edit seluruh teks profil, peran, daftar proyek, keahlian,
   sertifikat, lencana, dan tautan kontak langsung di file ini tanpa perlu
   menyentuh file HTML/JSX (src/App.jsx) maupun CSS (src/index.css).
============================================================================ */

export const PROFILE = {
  brand: 'BuiltByL',
  name: 'Herlina Safitri',
  photo: '/projects/PROFILE.png',
  role: 'Fullstack Developer & System Analyst',
  university: 'Universitas Perwira Purbalingga',
  major: 'S1 Informatika (Semester 5)',
  period: '2024 – 2028 (Perkiraan Lulus)',
  gpa: '3,79 / 4,00',
  location: 'Purbalingga, Jawa Tengah',
  summary:
    'Mahasiswa S1 Informatika semester 5 dengan peminatan pemrograman dan IPK 3,79/4,00. Berpengalaman sebagai System Analyst dan Fullstack Developer dengan kelebihan analisis kebutuhan pengguna, perancangan alur sistem, pengolahan data terstruktur, serta pengembangan aplikasi web dengan akses berbasis peran (Role-Based Access Control).',
  courses: ['Basis Data', 'Rekayasa Perangkat Lunak', 'Pemrograman Web', 'Cloud Computing', 'SEO (Search Engine Optimization)'],
  email: 'herlinasafitrie@gmail.com',
  github: 'https://github.com/herlinasaff',
  githubLabel: 'github.com/herlinasaff',
  linkedin: 'https://linkedin.com/in/herlinasaff',
  linkedinLabel: 'linkedin.com/in/herlinasaff',
  wordpress: 'https://builtbyltools.wordpress.com',
  wordpressLabel: 'builtbyltools.wordpress.com',
  cvUrl: '/CV_Herlina_Safitri.pdf',
};

export const HERO_CAT_QUOTES = [
  'Meow! Klik Press Start atau pilih langsung stage di bawah!',
  'Fun fact: Herlina punya IPK 3,79 & 8 studi kasus nyata :3',
  'Lagi buru-buru? Coba Mode Cepat untuk lihat semua dalam 1 halaman!',
  'Coba ganti tema Siang ☀️ / Malam 🌙 untuk melihat langit berubah!',
];

export const MISSIONS = [
  {
    id: 'fs',
    keyNum: '1',
    emoji: '💻',
    title: 'Fullstack Builder & Analyst',
    tag: 'FULLSTACK & SYSTEM ANALYSIS',
    desc: 'Fokus pada pengembangan aplikasi web end-to-end (POS Restoran, RuteKu, SIMATU) mulai dari analisis kebutuhan, PRD, hingga implementasi antarmuka, API, dan database.',
    signatureTools: ['React', 'Laravel', 'PostgreSQL', 'PRD & Flowchart'],
    stats: [
      { label: 'Fullstack Web Dev', val: 92 },
      { label: 'System Analysis & PRD', val: 95 },
      { label: 'Security (RBAC/JWT)', val: 88 },
    ],
    finishPitch:
      'Siap berkontribusi langsung dalam membangun fitur end-to-end sekaligus menerjemahkan kebutuhan pemangku kepentingan menjadi PRD, alur sistem, dan basis data terstruktur.',
    waText:
      'Halo Herlina, saya baru saja menyelesaikan quest BuiltByL sebagai Fullstack Builder & Analyst dan tertarik berdiskusi mengenai peluang magang/kolaborasi pengembangan web.',
  },
  {
    id: 'data',
    keyNum: '2',
    emoji: '📊',
    title: 'Data & Visual Crafter',
    tag: 'DATA, NLP & VISUAL UI',
    desc: 'Fokus pada normalisasi database 1NF–3NF, eksperimen scraping & sentimen Python (Naïve Bayes), desain carousel & infografis, serta eksplorasi antarmuka BuiltByL.',
    signatureTools: ['MySQL 3NF', 'Python NLP', 'Canva & Picsart', 'Interactive UI'],
    stats: [
      { label: 'Database Normalization', val: 94 },
      { label: 'Python / NLP', val: 84 },
      { label: 'Visual & UI Crafting', val: 92 },
    ],
    finishPitch:
      'Mampu merapikan data kompleks menjadi skema relasional 3NF yang bersih, mengolah analisis teks dengan Python, sekaligus menyajikannya dalam antarmuka dan visual yang komunikatif.',
    waText:
      'Halo Herlina, saya baru saja menyelesaikan quest BuiltByL sebagai Data & Visual Crafter dan tertarik membahas proyek pengolahan data serta visualisasi bersama Anda.',
  },
  {
    id: 'all',
    keyNum: '3',
    emoji: '⚡',
    title: 'All-Rounder · Semua Proyek',
    tag: 'LENGKAP · SELURUH PERAN & PROYEK',
    desc: 'Menampilkan seluruh 7 rekam jejak proyek, keahlian, dan sertifikat tanpa penyaringan khusus untuk evaluasi menyeluruh.',
    signatureTools: ['7 Studi Kasus', 'Fullstack + Analyst', 'Data + Visual'],
    stats: [
      { label: 'Fullstack & Analyst', val: 93 },
      { label: 'Database & NLP', val: 89 },
      { label: 'Visual & UI/UX', val: 91 },
    ],
    finishPitch:
      'Kombinasi antara ketajaman analisis sistem, eksekusi teknis fullstack, serta pengolahan data dan komunikasi visual—siap beradaptasi cepat untuk kebutuhan magang maupun proyek tim.',
    waText:
      'Halo Herlina, saya baru saja menyelesaikan eksplorasi lengkap portofolio BuiltByL dan tertarik untuk mendiskusikan peluang magang atau kolaborasi bersama Anda.',
  },
];

export const STAGES = [
  { id: 'tentang', label: 'Tentang', icon: '👾', sub: 'STAGE 01 // BASECAMP · PROFIL & AKADEMIK' },
  { id: 'proyek', label: 'Proyek', icon: '🕹️', sub: 'STAGE 02 // BOSS STAGE · 7 STUDI KASUS NYATA' },
  { id: 'skill', label: 'Skill', icon: '⚡', sub: 'STAGE 03 // SKILL TREE · MATRIKS KOMPETENSI' },
  { id: 'sertifikat', label: 'Sertifikat', icon: '🏆', sub: 'STAGE 04 // TROPHY ROOM · KREDENSIAL' },
  { id: 'kontak', label: 'Kontak', icon: '📡', sub: 'STAGE 05 // COMMS TOWER · TAUTAN & HUBUNGI' },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'Semua' },
  { id: 'fs', label: 'Fullstack & Analyst' },
  { id: 'data', label: 'Data & Visual' },
];

export const PROJECT_SHORT_STATUS = {
  'pos-restoran': 'Fondasi & Modul Inti',
  ruteku: 'MVP Berfungsi Utuh',
  'builtbyl-portfolio': 'Live & Interaktif',
  simatu: 'Blueprint Selesai',
  'ontask-norm': 'Skema 3NF MySQL',
  'naive-bayes-jokowi': 'Model Dievaluasi',
  'visual-kebaya': 'Aset Siap Publikasi',
  'seo-umkm-jateng': 'Analisis SEO Selesai',
};

export const PROJECTS = [
  {
    id: 'pos-restoran',
    emoji: '🍽️',
    tag: 'FREELANCE · POS & RBAC',
    title: 'Sistem Manajemen & POS Restoran',
    type: 'Proyek Freelance · Jul – Sep 2026',
    role: 'System Analyst & Fullstack Developer',
    categories: ['fs'],
    categoryLabels: ['Fullstack', 'System Analysis'],
    summary:
      'Sistem kasir (POS) dan manajemen operasional restoran terintegrasi dengan aturan harga/pembayaran dinamis per kategori pembeli, pembagian hak akses berbasis peran (RBAC), serta autentikasi API Laravel Sanctum.',
    stack: ['Laravel', 'Blade', 'PostgreSQL', 'Laravel Sanctum', 'RBAC'],
    stats: [
      { label: 'System Analysis & PRD', val: 94 },
      { label: 'Backend & RBAC Security', val: 90 },
      { label: 'PostgreSQL Modeling', val: 88 },
    ],
    status: 'Fondasi & Modul Inti Selesai (Ditangguhkan Klien karena Penyesuaian Anggaran)',
    situation:
      'Usaha restoran membutuhkan sistem terpusat untuk mengelola transaksi kasir (Point of Sale), pencatatan operasional, pembatasan hak akses antar-peran, serta aturan perhitungan pembayaran yang berbeda untuk tiap kategori pembeli di lapangan.',
    analystView: [
      'Melakukan requirements elicitation langsung bersama pemilik usaha, administrator, dan kepala operasional.',
      'Menggali dan memetakan aturan bisnis pembayaran tiap produk berdasarkan 3 kategori pelanggan: skema gratis (Rp 0) untuk pelanggan VIP, tambahan biaya Rp2.000 per piring untuk pelanggan Biro/rombongan, serta pembayaran sesuai harga menu bagi pelanggan Umum.',
      'Menyusun dokumen PRD, rancangan alur sistem (system blueprint), prototipe antarmuka POS (termasuk manajemen shift Siang/Malam dan pengelompokan kategori menu), serta proposal teknis sebagai acuan kerja.',
      'Memetakan matriks hak akses antar-aktor (Admin, Kasir, dan Pemilik) agar setiap peran hanya mengakses modul yang relevan.',
    ],
    engineerView: [
      'Merancang skema basis data transaksional menggunakan PostgreSQL yang mendukung kategori pelanggan (Umum, VIP, Biro) serta variasi aturan perhitungan biaya per item/piring.',
      'Mengembangkan modul inti aplikasi berbasis Laravel dan Blade hingga tahap awal, termasuk antarmuka kasir POS dengan kalkulasi Grand Total otomatis sesuai kategori pelanggan (Umum sesuai harga menu, VIP Rp 0, dan Biro +Rp2.000 × jumlah piring).',
      'Mengimplementasikan lapisan keamanan RBAC dengan pembatasan menu dinamis per peran (Admin 9 modul, Pemilik 5 modul, Kasir 4 modul), autentikasi API Laravel Sanctum, autentikasi sesi, serta validasi masukan data.',
    ],
    result:
      'Fondasi arsitektur sistem, dokumentasi teknis, dan modul inti berhasil dibangun secara rapi sebelum proyek ditangguhkan secara profesional akibat penyesuaian anggaran dari pihak klien.',
    deliverables: {
      demoTitle: 'Simulasi RBAC & Mini Kasir POS',
      demoSubtitle:
        'Ganti peran aktor (Owner, Admin, Kasir, Dapur) untuk menguji izin akses Sanctum & proses transaksi kasir secara langsung.',
      liveUrl: '',
      repoUrl: '',
      gallery: [
        {
          id: 'pos-login',
          tag: 'AUTENTIKASI',
          title: 'Halaman Login Berkah Mulia Restaurant Management',
          caption: 'Gerbang masuk terpusat (Username & Password) menuju sistem kasir dan manajemen restoran berbasis peran.',
          image: '/projects/login-pos.PNG',
          fileHint: 'public/projects/login-pos.PNG',
          previewKind: 'pos-ui',
        },
        {
          id: 'pos-rbac-admin',
          tag: 'RBAC · ADMIN',
          title: 'Hak Akses Peran Admin (9 Modul Lengkap)',
          caption: 'Akses penuh ke Dashboard, Kasir, Pembelian, Data Pemasok, Inventaris & Stok, Riwayat Penjualan/Pembelian, Biaya Operasional, dan Analitik.',
          image: '/projects/rbac-admin-pos.PNG',
          fileHint: 'public/projects/rbac-admin-pos.PNG',
          previewKind: 'pos-rbac',
        },
        {
          id: 'pos-rbac-kasir',
          tag: 'RBAC · KASIR',
          title: 'Hak Akses Peran Kasir (4 Modul Operasional)',
          caption: 'Pembatasan menu khusus operasional harian: Dashboard, Kasir, Riwayat Penjualan, dan Inventaris & Stok.',
          image: '/projects/rbac-kasir-pos.PNG',
          fileHint: 'public/projects/rbac-kasir-pos.PNG',
          previewKind: 'pos-rbac',
        },
        {
          id: 'pos-rbac-pemilik',
          tag: 'RBAC · PEMILIK',
          title: 'Hak Akses Peran Pemilik (5 Modul Manajerial)',
          caption: 'Tampilan khusus pemilik usaha untuk memantau Dashboard, Analitik, Riwayat Penjualan, Riwayat Pembelian, dan Biaya Operasional.',
          image: '/projects/rbac-pemilik-pos.PNG',
          fileHint: 'public/projects/rbac-pemilik-pos.PNG',
          previewKind: 'pos-rbac',
        },
        {
          id: 'pos-kasir-ui',
          tag: 'ANTARMUKA KASIR',
          title: 'Antarmuka POS Kasir, Shift & Kategori Menu',
          caption: 'Tampilan kasir utama dengan keranjang pesanan, pencarian & filter kategori menu (Paket, Prasmanan, Minuman, dll.), pilihan jenis pelanggan, serta indikator Shift Siang/Malam.',
          image: '/projects/kasir-pos.png',
          fileHint: 'public/projects/kasir-pos.png',
          previewKind: 'pos-ui',
        },
        {
          id: 'pos-kasir-umum',
          tag: 'ATURAN · UMUM',
          title: 'Perhitungan Transaksi Pelanggan Umum',
          caption: 'Pesanan 2 item (Subtotal Rp 53.000) pada kategori Umum dikenakan Grand Total Rp 53.000 sesuai harga menu tanpa biaya tambahan.',
          image: '/projects/kasir-umum.png',
          fileHint: 'public/projects/kasir-umum.png',
          previewKind: 'pos-ui',
        },
        {
          id: 'pos-kasir-vip',
          tag: 'ATURAN · VIP',
          title: 'Perhitungan Transaksi Pelanggan VIP (Gratis)',
          caption: 'Dengan item yang sama (Subtotal Rp 53.000), memilih kategori VIP otomatis menerapkan skema gratis sehingga Grand Total menjadi Rp 0.',
          image: '/projects/kasir-vip.png',
          fileHint: 'public/projects/kasir-vip.png',
          previewKind: 'pos-ui',
        },
        {
          id: 'pos-kasir-biro',
          tag: 'ATURAN · BIRO',
          title: 'Perhitungan Transaksi Pelanggan Biro (+Rp2.000/Piring)',
          caption: 'Memilih kategori Biro memunculkan input jumlah piring (2 piring × Rp 2.000 = Rp 4.000), sehingga Grand Total menjadi Rp 57.000.',
          image: '/projects/kasir-biro.png',
          fileHint: 'public/projects/kasir-biro.png',
          previewKind: 'pos-ui',
        },
      ],
    },
  },
  {
    id: 'ruteku',
    emoji: '🗺️',
    tag: 'MANDIRI · FULLSTACK MVP',
    title: 'RuteKu – Penjadwalan & Pemantauan Kunjungan Lapangan',
    type: 'Proyek Mandiri · Okt 2026',
    role: 'End-to-End Fullstack Developer',
    categories: ['fs'],
    categoryLabels: ['Fullstack', 'Frontend'],
    summary:
      'Aplikasi web penjadwalan kunjungan lapangan multi-sektor dengan pengurutan rute otomatis berdasarkan waktu & lokasi serta pelacakan tiket publik tanpa login.',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'JWT'],
    stats: [
      { label: 'Fullstack Web (React + Express)', val: 95 },
      { label: 'Database & Prisma (8 Tabel)', val: 92 },
      { label: 'UX & Public Ticket Tracking', val: 90 },
    ],
    status: 'MVP Selesai & Berfungsi Menyeluruh',
    situation:
      'Koordinasi kunjungan lapangan antara admin, petugas, dan klien sering terkendala rute tidak efisien serta minimnya transparansi status kunjungan bagi klien.',
    analystView: [
      'Memetakan alur kerja tiga aktor utama (administrator, petugas lapangan, dan klien) dengan kebutuhan antarmuka masing-masing.',
      'Merancang logika prioritas urutan kunjungan berdasarkan parameter waktu jadwal dan jarak lokasi.',
      'Menghilangkan hambatan akses klien melalui skema pelacakan status publik cukup dengan kode tiket tanpa wajib membuat akun.',
    ],
    engineerView: [
      'Membangun frontend interaktif dengan React & Tailwind CSS serta backend REST API dengan Express.js.',
      'Merancang 8 tabel relasional di PostgreSQL menggunakan Prisma ORM.',
      'Mengamankan akses menggunakan JWT authentication dan enkripsi kata sandi.',
    ],
    result:
      'Versi Minimum Viable Product (MVP) selesai dikembangkan dan berfungsi utuh dari sisi antarmuka, logika backend, hingga basis data.',
    deliverables: {
      demoTitle: 'Tautan Live Aplikasi RuteKu',
      demoSubtitle:
        'Akses langsung aplikasi RuteKu melalui tautan live demo untuk mencoba alur penjadwalan & pelacakan kunjungan. Gunakan akun testing berikut:\n' +
        '- Email Admin: admin@ruteku.id, password: admin123\n' +
        '- Email Petugas: teknisi@ruteku.id, password: teknisi123\n' +
        '- Kode Cek Status Kunjungan: TKT-35C8FN',
      liveUrl: 'https://ruteku-project.vercel.app/',
      repoUrl: 'https://github.com/herlinasaff/SI-KunjunganLapangan',
      gallery: [],
    },
  },
  {
    id: 'builtbyl-portfolio',
    emoji: '👾',
    tag: 'MANDIRI · INTERACTIVE UI/UX',
    title: 'BuiltByL – Portofolio Interaktif Bergaya Retro Pixel-Arcade',
    type: 'Proyek Mandiri · Des 2026',
    role: 'UI/UX Designer & Frontend Developer',
    categories: ['data'],
    categoryLabels: ['Frontend', 'UI/UX & Visual'],
    summary:
      'Website portofolio interaktif bergaya game retro pixel-arcade lengkap dengan latar Living Pixel Sky & Parallax Clouds, kartu 3D Loadout, mini-game runner, efek suara 8-bit Web Audio API, dan Mode Cepat ramah rekruter.',
    stack: ['React', 'Tailwind CSS', 'Vite', 'Web Audio API', 'CSS Parallax', 'SVG Pixel Art'],
    stats: [
      { label: 'Interactive UI & Motion', val: 96 },
      { label: 'UX Flow & Accessibility', val: 94 },
      { label: 'Modular Frontend Architecture', val: 92 },
    ],
    status: 'Live & Terus Dikembangkan (Mode Game + Mode Cepat)',
    situation:
      'Portofolio statis sering kurang mencerminkan karakter teknis sekaligus ketajaman analisis sistem, namun portofolio yang terlalu gamified berisiko memperlambat rekruter yang ingin meninjau profil secara cepat.',
    analystView: [
      'Merancang arsitektur dua jalur pengalaman pengguna: alur petualangan interaktif (Pilih Peran, Mini-Runner, World Scroll-to-Run, Recruiter Pass) serta Mode Cepat satu halaman bagi rekruter.',
      'Menyusun struktur bedah studi kasus Dual View (Sudut System Analyst vs Engineer) dan filter proyek berbasis peran agar informasi paling relevan langsung menonjol.',
      'Memisahkan proyek secara bersih ke dalam 3 file utama (content.js, index.css, App.jsx) guna memudahkan pemeliharaan konten dan tampilan di masa depan.',
    ],
    engineerView: [
      'Membangun antarmuka responsif berbasis React, Vite, dan Tailwind CSS dengan latar Living Pixel Sky & 3-Tier Parallax Clouds yang adaptif antara Mode Malam dan Mode Siang.',
      'Mengimplementasikan kartu 3D perspective tilt, synthesizer efek suara 8-bit murni berbasis Web Audio API tanpa aset audio eksternal, serta navigasi pintasan keyboard.',
      'Menerapkan praktik web modern: animasi berbasis GPU compositor, prefers-reduced-motion, tombol jeda animasi langit (WCAG 2.2.2), dan ring focus-visible berkontras tinggi.',
    ],
    result:
      'Menghasilkan portofolio personal yang interaktif, ringan, mudah diperbarui, sekaligus menjadi bukti langsung kemampuan perancangan UX, arsitektur frontend, dan detail visual.',
    deliverables: {
      demoTitle: 'Mini 8-Bit Soundboard & Kontrol Langit Live',
      demoSubtitle:
        'Uji langsung synthesizer efek suara 8-bit Web Audio API dan ubah suasana Living Pixel Sky di balik modal ini.',
      liveUrl: 'https://herlinasaff-portfolio.vercel.app/',
      repoUrl: 'https://github.com/herlinasaff/builtbyl-portfolio',
      gallery: [],
    },
  },
  {
    id: 'simatu',
    emoji: '📋',
    tag: 'AKADEMIK · SYSTEM BLUEPRINT',
    title: 'SIMATU & Sistem Pengurutan Deadline Tugas',
    type: 'Proyek Akademik · Tim',
    role: 'System Analyst',
    categories: ['fs'],
    categoryLabels: ['System Analysis'],
    summary:
      'Perancangan spesifikasi kebutuhan, alur kerja sistem, dan matriks prioritas fitur untuk dua sistem manajemen tugas & tenggat waktu mahasiswa.',
    stack: ['Requirements Elicitation', 'Flowchart', 'System Blueprint', 'Prioritization Matrix'],
    stats: [
      { label: 'Requirements Elicitation', val: 96 },
      { label: 'System Flow & Blueprint', val: 94 },
      { label: 'Prioritization Matrix', val: 91 },
    ],
    status: 'Dokumentasi & Blueprint Selesai',
    situation:
      'Tim pengembang membutuhkan spesifikasi kebutuhan dan alur kerja sistem yang jernih sebelum memasuki tahap penulisan kode pada dua aplikasi produktivitas mahasiswa.',
    analystView: [
      'Menggali kebutuhan pengguna utama dan memetakan kendala manajemen tenggat waktu (deadline) tugas mahasiswa.',
      'Menyusun ide pembagian hak akses antar-peran (Admin, Dosen, Mahasiswa) serta struktur master data akademik (mahasiswa, dosen, mata kuliah, fakultas/prodi, semester, dan enrollment).',
      'Merancang alur pemantauan ketepatan waktu pengumpulan tugas, antrean koreksi dosen, serta skema notifikasi real-time melalui Bot Telegram.',
      'Menyusun system flow serta spesifikasi fungsional sebagai fondasi bagi seluruh anggota tim pengembang.',
      'Menyusun matriks prioritas fitur berdasarkan urgensi dan dampak agar pengerjaan tim tepat sasaran.',
    ],
    engineerView: [
      'Menyelaraskan definisi input-proses-output tiap modul (Dashboard Admin, Portal Pengajaran Dosen, dan Beranda Mahasiswa) agar siap diterjemahkan langsung menjadi komponen UI dan endpoint API.',
      'Mendukung integrasi visualisasi statistik pengumpulan tugas (tepat waktu vs terlambat), pemantauan SKS & tenggat terdekat, serta tautan notifikasi Bot Telegram.',
      'Meminimalkan revisi teknis di tengah pengembangan melalui dokumentasi alur yang terstruktur.',
    ],
    result:
      'Menghasilkan dokumen spesifikasi kebutuhan dan alur sistem yang mempercepat penyelarasan pemahaman antaranggota tim selama proses pengembangan.',
    deliverables: {
      demoTitle: 'Tautan Live Aplikasi SIMATU (Vercel)',
      demoSubtitle:
        'Akses langsung aplikasi SIMATU yang sudah ter-deploy di Vercel melalui tautan di bawah ini.',
      liveUrl: 'https://sistem-management-tugas-mhs.vercel.app/',
      repoUrl: '',
      gallery: [
        {
          id: 'simatu-admin',
          tag: 'DASHBOARD ADMIN',
          title: 'Portal Administrator & Analitik Sistem',
          caption:
            'Ringkasan data akademik terpusat (mahasiswa, dosen, mata kuliah, tugas aktif), grafik ketepatan waktu pengumpulan, serta manajemen sistem.',
          image: '/projects/admin-simatu.png',
          fileHint: 'public/projects/admin-simatu.png',
          previewKind: 'simatu-flow',
        },
        {
          id: 'simatu-dosen',
          tag: 'DASHBOARD DOSEN',
          title: 'Portal Pengajaran & Penilaian Dosen',
          caption:
            'Halaman kelola mata kuliah diampu, pembuatan tugas digital, antrean koreksi submission mahasiswa, dan integrasi notifikasi Bot Telegram.',
          image: '/projects/dosen-simatu.png',
          fileHint: 'public/projects/dosen-simatu.png',
          previewKind: 'simatu-matrix',
        },
        {
          id: 'simatu-mahasiswa',
          tag: 'DASHBOARD MAHASISWA',
          title: 'Beranda Mahasiswa & Pengurutan Tenggat Tugas',
          caption:
            'Pemantauan beban SKS, status tugas aktif, daftar tenggat tugas terdekat lengkap dengan status pengumpulan, serta notifikasi Telegram.',
          image: '/projects/mahasiswa-simatu.png',
          fileHint: 'public/projects/mahasiswa-simatu.png',
          previewKind: 'simatu-flow',
        },
      ],
    },
  },
  {
    id: 'ontask-norm',
    emoji: '🗄️',
    tag: 'BASIS DATA · 1NF–3NF',
    title: 'Normalisasi Basis Data Dataset OnTask (69 Kolom → 4 Tabel)',
    type: 'Proyek Akademik · Rekayasa Basis Data',
    role: 'Database Designer',
    categories: ['data'],
    categoryLabels: ['Data & Database', 'System Analysis'],
    summary:
      'Transformasi dataset mentah pembelajaran mahasiswa berskala 69 kolom (denormalized) menjadi 4 tabel relasional bersih berstandar 1NF–3NF di MySQL.',
    stack: ['MySQL', 'SQL (DDL/DML)', 'ERD', 'Normalisasi 1NF–3NF'],
    stats: [
      { label: 'Functional Dependency', val: 95 },
      { label: 'Normalisasi 1NF → 3NF', val: 96 },
      { label: 'MySQL Relational Integrity', val: 92 },
    ],
    status: 'Skema Fisik & Implementasi MySQL Selesai',
    situation:
      'Dataset mentah pembelajaran mahasiswa dari platform OnTask berbentuk tabel tunggal besar berisi 69 kolom yang rawan redundansi serta anomali insert, update, dan delete.',
    analystView: [
      'Menganalisis ketergantungan fungsional (functional dependency) di seluruh 69 atribut data pembelajaran mahasiswa pada tabel mentah unf_all_data.',
      'Mengelompokkan entitas logis (mahasiswa, forum_mingguan, video_mingguan, dan jawaban_ujian) untuk menghilangkan grup berulang, ketergantungan parsial, dan ketergantungan transitif.',
    ],
    engineerView: [
      'Menerapkan tahapan normalisasi 1NF (nf1_forum, nf1_ujian, nf1_video) → 2NF (nf2_mahasiswa, nf2_forum_mingguan, nf2_total_forum, nf2_video_mingguan, nf2_jawaban_ujian, nf2_total_ujian) → 3NF secara sistematis di database db_mahasiswa.',
      'Memecah struktur tunggal menjadi 4 tabel relasional terhubung via Primary Key dan Foreign Key yang valid, dilengkapi 3 view analitik (v_mahasiswa_lengkap, v_total_forum, v_total_ujian) di phpMyAdmin Designer MySQL.',
    ],
    result:
      'Skema basis data relasional 4 tabel yang bersih, bebas redundansi, menjaga integritas referensial, dan jauh lebih efisien untuk kueri analisis pembelajaran.',
    deliverables: {
      demoTitle: 'Simulator Transformasi Normalisasi (0NF → 3NF)',
      demoSubtitle:
        'Klik tiap tahap (Raw 69 Kolom → 1NF → 2NF → 3NF) untuk melihat pemecahan tabel & relasi PK/FK MySQL.',
      liveUrl: '',
      repoUrl: '',
      gallery: [
        {
          id: 'ontask-erd',
          tag: 'ERD 3NF MYSQL',
          title: 'Diagram Normalisasi 1NF–3NF (69 Kolom Data)',
          caption: 'Diagram Designer phpMyAdmin (db_mahasiswa): transformasi dari unf_all_data → 1NF → 2NF → 4 tabel 3NF (mahasiswa, forum_mingguan, video_mingguan, jawaban_ujian) beserta 3 view analitik.',
          image: '/projects/ontask-erd-3nf.png',
          fileHint: 'public/projects/ontask-erd-3nf.png',
          previewKind: 'ontask-erd',
        },
      ],
    },
  },
  {
    id: 'naive-bayes-jokowi',
    emoji: '🧠',
    tag: 'DATA SCIENCE · PYTHON NLP',
    title: 'Analisis Sentimen Naïve Bayes Pemberitaan "Jokowi"',
    type: 'Proyek Akademik · Data Science / NLP',
    role: 'Data & ML Experimenter',
    categories: ['data'],
    categoryLabels: ['Data & NLP'],
    summary:
      'Alur eksperimen klasifikasi teks otomatis berbasis Python & Naïve Bayes untuk memetakan sentimen berita daring ke dalam kelas Positif, Negatif, dan Netral.',
    stack: ['Python', 'Google Colab', 'NLP', 'Naïve Bayes'],
    stats: [
      { label: 'Text Preprocessing', val: 88 },
      { label: 'Naïve Bayes Modeling', val: 86 },
      { label: 'Sentiment Insight Clarity', val: 85 },
    ],
    status: 'Eksperimen & Evaluasi Model Selesai',
    situation:
      'Tingginya volume pemberitaan daring terkait tokoh publik memerlukan pemrosesan teks otomatis guna memetakan kecenderungan sentimen secara objektif.',
    analystView: [
      'Merumuskan skema pelabelan dan target klasifikasi tiga kelas sentimen (Positif 119 artikel / 50,6%, Negatif 88 artikel / 37,4%, dan Netral 28 artikel / 11,9%) pada korpus berita.',
      'Mengevaluasi keterbacaan distribusi hasil klasifikasi, kata dominan (Word Cloud & Top 15 Kata), serta pemetaan kecenderungan sentimen pada sumber berita teratas (detikNews, Kompas.com, CNN Indonesia, Presiden RI, Kompas.tv) untuk penarikan kesimpulan tren pemberitaan.',
    ],
    engineerView: [
      'Menyiapkan pipeline eksperimen Python di Google Colab untuk pengolahan korpus berita.',
      'Melakukan text preprocessing untuk membersihkan derau (noise), ekstraksi fitur teks, dan pelatihan model klasifikasi Naïve Bayes yang dibandingkan dengan SVM (LinearSVC) menggunakan Confusion Matrix, Accuracy (78,7% vs 80,9%), serta F1-Score (78,4% vs 80,7%).',
    ],
    result:
      'Berhasil membangun alur klasifikasi sentimen otomatis yang memetakan distribusi sentimen positif, negatif, dan netral pada kumpulan teks berita.',
    deliverables: {
      demoTitle: 'Uji Coba Pipeline NLP & Sentimen Naïve Bayes + Colab',
      demoSubtitle:
        'Pilih contoh berita atau ketik judul berita sendiri untuk melihat tahapan text preprocessing & probabilitas sentimen, atau buka notebook Google Colab asli.',
      liveUrl: 'https://colab.research.google.com/drive/1BC79FbzT9SLoKaPtJh_X-T3n1_xPk-vO?usp=sharing',
      repoUrl: '',
      gallery: [
        {
          id: 'nb-chart',
          tag: 'DISTRIBUSI SENTIMEN',
          title: 'Distribusi Sentimen Berita "Jokowi" (Pie & Bar Chart)',
          caption:
            'Visualisasi proporsi dan jumlah artikel per kelas sentimen: Positif 119 artikel (50,6%), Negatif 88 artikel (37,4%), dan Netral 28 artikel (11,9%).',
          image: '/projects/distribusi-sentimen.png',
          fileHint: 'public/projects/distribusi-sentimen.png',
          previewKind: 'nb-chart',
        },
        {
          id: 'nb-wordcloud',
          tag: 'WORD CLOUD',
          title: 'Word Cloud per Kategori Sentimen',
          caption:
            'Pemetaan kata dominan pada masing-masing kelas sentimen: Positif (119 artikel), Negatif (88 artikel), dan Netral (28 artikel).',
          image: '/projects/word-cloud-sentimen.png',
          fileHint: 'public/projects/word-cloud-sentimen.png',
          previewKind: 'nb-colab',
        },
        {
          id: 'nb-eval',
          tag: 'EVALUASI MODEL',
          title: 'Evaluasi Model: Naïve Bayes vs SVM (LinearSVC)',
          caption:
            'Perbandingan Confusion Matrix serta skor Accuracy & F1-Score: Naïve Bayes (78,7% / 78,4%) vs SVM (80,9% / 80,7%).',
          image: '/projects/akurasi-perbandingan-model.png',
          fileHint: 'public/projects/akurasi-perbandingan-model.png',
          previewKind: 'nb-chart',
        },
        {
          id: 'nb-top-words',
          tag: 'FREKUENSI KATA',
          title: 'Top 15 Kata Paling Sering per Sentimen',
          caption:
            'Grafik batang horizontal 15 kata dengan frekuensi kemunculan tertinggi pada berita bersentimen Positif, Negatif, dan Netral.',
          image: '/projects/top-15-kata.png',
          fileHint: 'public/projects/top-15-kata.png',
          previewKind: 'nb-chart',
        },
        {
          id: 'nb-sources',
          tag: 'ANALISIS SUMBER',
          title: 'Analisis Sumber Berita & Distribusi Sentimen (Top 10 & Top 5)',
          caption:
            'Peringkat 10 portal berita terbanyak dalam dataset beserta perbandingan sentimen Negatif, Netral, dan Positif pada 5 sumber teratas.',
          image: '/projects/sumber-berita.png',
          fileHint: 'public/projects/sumber-berita.png',
          previewKind: 'nb-chart',
        },
      ],
    },
  },
  {
    id: 'visual-kebaya',
    emoji: '🎨',
    tag: 'KREATIF · VISUAL DESIGN',
    title: 'Desain Konten Visual: Carousel & Infografis Edukasi Kebaya',
    type: 'Proyek Kreatif · Komunikasi Visual',
    role: 'Content & Visual Designer',
    categories: ['data'],
    categoryLabels: ['Visual & UI Content'],
    summary:
      'Perancangan hierarki informasi, storyboarding multi-slide carousel, serta infografis edukasi budaya kebaya menggunakan Canva dan Picsart.',
    stack: ['Canva', 'Picsart', 'Information Hierarchy', 'Storyboarding'],
    stats: [
      { label: 'Information Hierarchy', val: 93 },
      { label: 'Storyboarding Carousel', val: 91 },
      { label: 'Visual Composition', val: 89 },
    ],
    status: 'Aset Visual Selesai & Siap Publikasi',
    situation:
      'Informasi budaya mengenai kebaya perlu dikemas ulang ke format visual digital yang ringkas, terstruktur, dan menarik bagi audiens media sosial.',
    analystView: [
      'Menyusun kerangka hierarki informasi dan alur cerita antar-slide (storyboarding) agar pesan tersampaikan bertahap, mencakup 3 pilar narasi kebaya (Simbol Sejarah, Perempuan, Kebanggaan Indonesia) pada carousel serta 4 langkah pelestarian pada infografis.',
      'Memastikan keterbacaan teks serta keseimbangan antara data edukatif dan daya tarik visual.',
    ],
    engineerView: [
      'Mengolah aset grafis, tata letak (layouting), pemilihan tipografi, dan komposisi warna terpadu memakai Canva & Picsart.',
      'Menghasilkan seri carousel multi-slide serta infografis satu halaman yang konsisten.',
    ],
    result:
      'Seri konten edukasi visual berketerbacaan tinggi yang membuktikan kemampuan menerjemahkan informasi kompleks menjadi visual ramah pengguna.',
    deliverables: {
      demoTitle: 'Preview Interaktif Carousel Kebaya + Mode X-Ray',
      demoSubtitle:
        'Geser antar-slide edukasi kebaya dan aktifkan Mode X-Ray untuk melihat anatomi hierarki informasi & storyboarding.',
      liveUrl: '',
      repoUrl: '',
      gallery: [
        {
          id: 'kebaya-carousel',
          tag: 'CAROUSEL MULTI-SLIDE',
          title: 'Seri Slide Edukasi Budaya Kebaya (Canva & Picsart)',
          caption: 'Desain carousel edukasi kebaya sebagai warisan budaya perempuan Indonesia: Simbol Sejarah, Perempuan, dan Kebanggaan Indonesia.',
          image: '/projects/kebaya-carousel.png',
          fileHint: 'public/projects/kebaya-carousel.png',
          previewKind: 'kebaya-carousel',
        },
        {
          id: 'kebaya-infografis',
          tag: 'INFOGRAFIS',
          title: 'Infografis Upayakan Warisan Budaya Kebaya',
          caption: 'Infografis 4 langkah pelestarian kebaya dengan komposisi tipografi, palet warna Nusantara, dan ringkasan visual siap publikasi.',
          image: '/projects/kebaya-infografis.jpg',
          fileHint: 'public/projects/kebaya-infografis.jpg',
          previewKind: 'kebaya-infografis',
        },
      ],
    },
  },
  {
    id: 'seo-umkm-jateng',
    emoji: '📈',
    tag: 'AKADEMIK · SEO & DEMAND ANALYSIS',
    title: 'Analisis Tren Pencarian & Demand UMKM Jawa Tengah (SEO)',
    type: 'Proyek Akademik · Okt 2026',
    role: 'SEO & Market Demand Analyst',
    categories: ['data'],
    categoryLabels: ['SEO & Data Analysis'],
    summary:
      'Membandingkan tren pencarian 12 bulan di Jawa Tengah untuk keyword produk UMKM (seblak, dimsum, cireng) menggunakan Google Trends, Google Search (SERP), dan Gemini AI untuk menilai peluang pasar serta search intent.',
    stack: ['Google Trends', 'Google Search (SERP)', 'Gemini AI', 'Search Intent', 'Keyword Research'],
    stats: [
      { label: 'Google Trends Demand', val: 92 },
      { label: 'SERP & Search Intent', val: 90 },
      { label: 'AI Cross-Validation', val: 88 },
    ],
    status: 'Laporan Analisis & Presentasi Selesai',
    situation:
      'Pelaku UMKM kuliner perlu menentukan produk dan kata kunci promosi yang paling potensial di Jawa Tengah (termasuk pengamatan wilayah Purbalingga) berdasarkan minat pencarian nyata dan maksud pencarian pengguna.',
    analystView: [
      'Menetapkan cakupan analisis utama pada Jawa Tengah (12 bulan terakhir, Penelusuran Web, semua kategori) karena penyempitan langsung ke tingkat kabupaten seperti Purbalingga tidak selalu menyediakan data yang cukup pada beberapa keyword, sambil tetap mengamati rincian kota yang tersedia.',
      'Membandingkan posisi minat pencarian relatif di Google Trends: Seblak menempati posisi tertinggi dan paling stabil, Dimsum di posisi kedua (fluktuatif), dan Cireng terendah sebagai ceruk pasar (niche).',
      'Mengidentifikasi search intent dari Google Search (SERP, Tempat Terdekat, People Also Ask, dan Penelusuran Terkait): ketiganya memiliki pola multi-intent (Informasional + Lokal + Komersial) dengan fokus berbeda pada resep, produk frozen, harga, dan lokasi terdekat.',
      'Melakukan validasi silang hasil Google Search dan Google Trends menggunakan Gemini AI serta mendokumentasikan keterbatasan analisis (skala minat relatif vs volume absolut).',
    ],
    engineerView: [
      'Menjalankan komparasi multi-keyword (dimsum, seblak, cireng) pada Google Trends untuk mengekstrak grafik minat seiring waktu, breakdown per kota (Grabag, Purbalingga, Bawen, Karanganyar, Magelang), serta kueri terkait yang meningkat pesat.',
      'Melakukan observasi SERP Google Search terlokalisasi (Cipawon, Purbalingga) untuk memetakan fitur hasil pencarian seperti Local Pack (Tempat), Knowledge Panel, Video Singkat, People Also Ask, serta kata kunci turunan.',
      'Menyusun tabel perbandingan tri-metode (Google Trends, Google Search, dan Gemini AI) untuk merumuskan rekomendasi keyword promosi UMKM.',
    ],
    result:
      'Menghasilkan laporan analisis SEO dan panduan presentasi yang menunjukkan keselarasan antar-alat: Seblak unggul dalam stabilitas minat relatif, sedangkan Dimsum dan Cireng memiliki peluang kuat pada keyword turunan resep, frozen, dan pencarian lokal terdekat.',
    deliverables: {
      demoTitle: 'Ringkasan Analisis SEO: Seblak, Dimsum & Cireng',
      demoSubtitle:
        'Eksplorasi bukti tangkapan layar Google Trends Jawa Tengah dan SERP Google Search untuk ketiga keyword UMKM.',
      liveUrl: '',
      repoUrl: '',
      gallery: [
        {
          id: 'seo-google-trends',
          tag: 'GOOGLE TRENDS',
          title: 'Perbandingan Minat Pencarian 12 Bulan (Jawa Tengah)',
          caption:
            'Grafik perbandingan minat relatif Dimsum, Seblak, dan Cireng selama 12 bulan di Jawa Tengah beserta rincian kota (termasuk Purbalingga) dan kueri terkait yang meningkat.',
          image: '/projects/google-trends.png',
          fileHint: 'public/projects/google-trends.png',
          previewKind: 'nb-chart',
        },
        {
          id: 'seo-seblak-serp',
          tag: 'SERP · SEBLAK',
          title: 'Hasil Pencarian Google Search: Keyword "Seblak"',
          caption:
            'Menampilkan Local Pack (Seblak Warung Simbul, Prasmanan Mama Veni, Sultan\'09), People Also Ask, resep & artikel kesehatan/asal-usul, serta pencarian terkait.',
          image: '/projects/seblak-browser.png',
          fileHint: 'public/projects/seblak-browser.png',
          previewKind: 'nb-colab',
        },
        {
          id: 'seo-dimsum-serp',
          tag: 'SERP · DIMSUM',
          title: 'Hasil Pencarian Google Search: Keyword "Dimsum"',
          caption:
            'Menampilkan video resep, Local Pack (Dimsum Narawi, Juragan Dimsum), People Also Ask, produk e-commerce (Shopee), serta kueri terkait (Dimsum Mentai, Harga, Resep, Goreng).',
          image: '/projects/dimsum-browser.png',
          fileHint: 'public/projects/dimsum-browser.png',
          previewKind: 'nb-colab',
        },
        {
          id: 'seo-cireng-serp',
          tag: 'SERP · CIRENG',
          title: 'Hasil Pencarian Google Search: Keyword "Cireng"',
          caption:
            'Dominasi intent informasional & ide usaha (resep Cookpad, YouTube, Video Singkat), People Also Ask, serta pencarian terkait (Cireng Isi, Frozen, Kuah, Terdekat).',
          image: '/projects/cireng-browser.png',
          fileHint: 'public/projects/cireng-browser.png',
          previewKind: 'nb-colab',
        },
      ],
    },
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Bahasa & Framework Web',
    iconKey: 'code',
    items: ['React', 'Tailwind CSS', 'Laravel', 'Blade', 'PHP', 'Node.js', 'Express', 'JavaScript', 'HTML/CSS', 'Python'],
  },
  {
    title: 'Basis Data & ORM',
    iconKey: 'database',
    items: ['PostgreSQL', 'MySQL', 'Prisma ORM', 'Normalisasi 1NF–3NF', 'ERD & Relational Modeling', 'SQL (DDL/DML)'],
  },
  {
    title: 'Analisis & Perancangan Sistem',
    iconKey: 'layers',
    items: ['Requirements Elicitation', 'PRD & System Blueprint', 'Flowchart', 'Prioritization Matrix', 'Stakeholder Communication'],
  },
  {
    title: 'Keamanan Aplikasi & Data',
    iconKey: 'shield',
    items: ['Role-Based Access Control (RBAC)', 'Laravel Sanctum', 'JWT Authentication', 'Input Validation', 'Naïve Bayes / NLP'],
  },
  {
    title: 'Tools & Desain Visual',
    iconKey: 'palette',
    items: ['Git & GitHub', 'Google Colab', 'Canva', 'Picsart', 'Storyboarding & Infografis'],
  },
];

export const CERTIFICATES = [
  {
    id: 'cert-1',
    title: 'Wordpress Introduction (Software Engineering)',
    issuer: 'MySkill — PT Linimuda Inspirasi Negeri',
    category: 'Pemrograman & Web',
    date: '18 September 2026',
    credentialId: '345059/WEB/LM/9/2026',
    pdfUrl: '/certificates/myskill-wordpress-se.pdf',
    competency:
      'Short Class Software Engineering: pengenalan arsitektur WordPress, manajemen konten, dan fondasi pengembangan web.',
    note: 'Sertifikat resmi MySkill Short Class (PDF). Klik kartu untuk melihat dokumen sertifikat asli.',
  },
  {
    id: 'cert-2',
    title: 'UI/UX Design Introduction',
    issuer: 'MySkill — PT Linimuda Inspirasi Negeri',
    category: 'UI/UX & Desain',
    date: '28 September 2026',
    credentialId: '345419/UIX/LM/10/2026',
    pdfUrl: '/certificates/myskill-uiux-design.pdf',
    competency:
      'Short Class UI/UX Research and Design: dasar riset pengguna, hierarki antarmuka, dan prinsip perancangan pengalaman pengguna.',
    note: 'Sertifikat resmi MySkill Short Class (PDF). Klik kartu untuk melihat dokumen sertifikat asli.',
  },
  {
    id: 'cert-3',
    title: 'AI for Work Productivity',
    issuer: 'MySkill — PT Linimuda Inspirasi Negeri',
    category: 'AI & Produktivitas',
    date: '14 Oktober 2026',
    credentialId: '349221/AFI/LM/10/2026',
    pdfUrl: '/certificates/myskill-ai-productivity.pdf',
    competency:
      'Short Class Artificial Intelligence: pemanfaatan AI generatif untuk mempercepat alur kerja, dokumentasi, dan produktivitas tim.',
    note: 'Sertifikat resmi MySkill Short Class (PDF). Klik kartu untuk melihat dokumen sertifikat asli.',
  },
  {
    id: 'cert-4',
    title: 'Data Science Introduction',
    issuer: 'MySkill — PT Linimuda Inspirasi Negeri',
    category: 'Data & NLP',
    date: '21 Oktober 2026',
    credentialId: '350776/DTA/LM/10/2026',
    pdfUrl: '/certificates/myskill-data-science.pdf',
    competency:
      'Short Class Data Analysis: fondasi eksplorasi data, pengolahan dataset terstruktur, dan pengenalan alur kerja Data Science.',
    note: 'Sertifikat resmi MySkill Short Class (PDF). Klik kartu untuk melihat dokumen sertifikat asli.',
  },
  {
    id: 'cert-5',
    title: 'Building Website with Loveable AI',
    issuer: 'MySkill — PT Linimuda Inspirasi Negeri',
    category: 'AI & Produktivitas',
    date: '29 Oktober 2026',
    credentialId: '351551/AFI/LM/11/2026',
    pdfUrl: '/certificates/myskill-ai-loveable.pdf',
    competency:
      'Short Class Artificial Intelligence: perancangan dan pembangunan antarmuka web modern secara iteratif menggunakan Loveable AI.',
    note: 'Sertifikat resmi MySkill Short Class (PDF). Klik kartu untuk melihat dokumen sertifikat asli.',
  },
];

export const BADGE_DEFS = {
  jumper: {
    id: 'jumper',
    icon: '🐾',
    title: 'First-Try Jumper',
    desc: 'Melompati batang kayu tanpa tersandung!',
    xp: 150,
  },
  dualVision: {
    id: 'dualVision',
    icon: '👁️',
    title: 'Dual Vision',
    desc: 'Membuka perspektif System Analyst & Engineer pada studi kasus.',
    xp: 150,
  },
  explorer: {
    id: 'explorer',
    icon: '🗺️',
    title: 'Full Explorer',
    desc: 'Menjelajahi seluruh 5 pos utama portofolio.',
    xp: 150,
  },
};
