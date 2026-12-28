export interface WorkProjectItem {
  slug: string;
  client: string;
  category: string;
  year: string;
  title: { id: string; en: string };
  summary: { id: string; en: string };
  challenge: { id: string; en: string };
  solution: { id: string; en: string };
  impact: { id: string; en: string };
  techStack: string[];
  imageUrl: string;
}

export const WORKS_DATA: WorkProjectItem[] = [
  {
    slug: "pt-david-pos",
    client: "PT DAVID BECKHAM",
    category: "POS & Hardware",
    year: "2026",
    title: {
      id: "Sistem Kasir Offline-First & Timbangan RS232",
      en: "Offline-First Retail POS & RS232 Scale",
    },
    summary: {
      id: "Aplikasi kasir toko & timbangan industri yang tetap lancar meski koneksi internet padam, terhubung langsung ke timbangan RS232 dan printer thermal.",
      en: "Resilient offline-first POS & industrial weighing terminal connected directly to RS232 scales and thermal receipt printers.",
    },
    challenge: {
      id: "Lokasi operasional sering mengalami gangguan internet sehingga pencatatan manual rawan salah hitung dan antrean truk menumpuk.",
      en: "Frequent factory network outages caused manual entry mistakes and long weighing queues.",
    },
    solution: {
      id: "Kami bangun Web POS offline-first berbasis IndexedDB (Dexie.js) dengan pembacaan langsung WebSerial RS232 dan sinkronisasi otomatis ke cloud saat internet kembali.",
      en: "We engineered an offline-first Web POS using IndexedDB (Dexie.js), direct WebSerial RS232 scale reading, and automatic background cloud sync.",
    },
    impact: { id: "Zero data-loss saat internet mati", en: "Zero data-loss during outages" },
    techStack: ["Next.js", "WebSerial RS232", "Dexie.js", "Supabase", "Thermal ESC/POS"],
    imageUrl: "/projects/david-pos.webp",
  },
  {
    slug: "fermion-roastery",
    client: "FERMION ROASTERY",
    category: "E-Commerce",
    year: "2026",
    title: {
      id: "Toko Online Specialty Coffee & Payment Otomatis",
      en: "Specialty Coffee E-Commerce & Auto Payments",
    },
    summary: {
      id: "Storefront kopi specialty berkecepatan tinggi dengan pemilih gilingan biji interaktif, stok multi-gudang, dan checkout QRIS/VA otomatis.",
      en: "High-speed specialty coffee storefront with interactive grind selector, live inventory, and automated QRIS/VA checkout.",
    },
    challenge: {
      id: "Proses order manual lewat chat membuat admin kewalahan saat promo dan stok sering tidak sinkron.",
      en: "Manual chat orders overwhelmed staff during promos and caused frequent stock mismatches.",
    },
    solution: {
      id: "Kami rancang toko online ringan berbasis Next.js dengan manajemen stok real-time di Supabase dan notifikasi order otomatis.",
      en: "We built a lightweight Next.js storefront backed by real-time Supabase inventory and automated order notifications.",
    },
    impact: { id: "PageSpeed 98+, konversi naik 2.4x", en: "98+ PageSpeed, 2.4x conversion" },
    techStack: ["Next.js", "Supabase", "Payment Gateway", "Tailwind CSS"],
    imageUrl: "/projects/fermion-roastery.webp",
  },
  {
    slug: "desa-digital",
    client: "PORTAL DESA DIGITAL",
    category: "Civic Tech",
    year: "2025",
    title: {
      id: "Portal Surat Online Warga & Administrasi Desa",
      en: "Smart Village Citizen Self-Service Portal",
    },
    summary: {
      id: "Warga dapat mengajukan surat keterangan secara online dengan verifikasi QR legalitas tanpa antre lama di kantor desa.",
      en: "Citizens request official documents online with instant QR verification and zero long queues.",
    },
    challenge: {
      id: "Pengurusan surat warga memakan waktu hingga 2 hari karena pencatatan masih manual di buku register.",
      en: "Manual ledger workflows delayed citizen document issuance up to 2 full days.",
    },
    solution: {
      id: "Portal layanan mandiri berbasis web dengan template PDF otomatis ber-QR code dan dashboard verifikasi cepat untuk perangkat desa.",
      en: "Web self-service portal with automated QR-stamped PDF generation and a fast approval dashboard for village staff.",
    },
    impact: { id: "Proses surat dari 2 hari jadi 3 menit", en: "2 days cut to 3 minutes" },
    techStack: ["Next.js", "PostgreSQL", "PDF Engine", "QR Verification"],
    imageUrl: "/projects/desa-digital.webp",
  },
  {
    slug: "qiyar-media",
    client: "QIYAR MEDIA",
    category: "Enterprise & ERP",
    year: "2026",
    title: {
      id: "QFlow ERP — Produksi, Order & Keuangan Terpadu",
      en: "QFlow ERP — Production, Orders & Finance",
    },
    summary: {
      id: "Sistem ERP internal untuk memantau alur order, progres produksi harian, dan rekap keuangan dalam satu dashboard.",
      en: "Unified internal ERP tracking incoming orders, daily production pipelines, and real-time finance reports.",
    },
    challenge: {
      id: "Data order tersebar di banyak spreadsheet sehingga owner sulit melihat margin dan status produksi real-time.",
      en: "Scattered spreadsheets made it hard for leadership to track live margins and production bottlenecks.",
    },
    solution: {
      id: "Dashboard multi-role terpusat dengan hak akses per divisi dan rekap laba-rugi otomatis.",
      en: "Centralized role-based dashboard with per-division permissions and automated profit-loss summaries.",
    },
    impact: { id: "Hemat 12+ jam rekap manual/pekan", en: "Saves 12+ hrs manual work/wk" },
    techStack: ["Next.js", "Supabase", "Role-Based Auth", "Realtime Reports"],
    imageUrl: "/projects/qiyar-media.webp",
  },
  {
    slug: "sobat-ngaji",
    client: "SOBAT NGAJI",
    category: "Mobile App",
    year: "2025",
    title: {
      id: "Aplikasi Mobile EdTech Lintas Platform (Flutter)",
      en: "Cross-Platform EdTech Mobile App (Flutter)",
    },
    summary: {
      id: "Aplikasi belajar interaktif ringan di iOS & Android dengan pelacakan progres harian dan dukungan mode offline.",
      en: "Lightweight interactive learning app on iOS & Android with daily progress tracking and offline support.",
    },
    challenge: {
      id: "Pengguna membutuhkan aplikasi yang ringan di HP spesifikasi rendah namun tetap responsif dan nyaman dipakai harian.",
      en: "Users needed a smooth daily learning experience even on entry-level smartphones.",
    },
    solution: {
      id: "Dibangun dengan Flutter + Riverpod dengan caching audio lokal dan sinkronisasi progres otomatis.",
      en: "Built with Flutter + Riverpod featuring local audio caching and background progress sync.",
    },
    impact: { id: "500+ pengguna aktif harian", en: "500+ daily active learners" },
    techStack: ["Flutter", "Riverpod", "Offline Sync", "Supabase"],
    imageUrl: "/projects/sobat-ngaji.webp",
  },
  {
    slug: "fourjective",
    client: "FOURJECTIVE STUDIO",
    category: "Creative Web",
    year: "2025",
    title: {
      id: "Website Portofolio Sinematik & Showreel 60fps",
      en: "Cinematic 60fps Studio Portfolio & Showreel",
    },
    summary: {
      id: "Website showcase visual beranimasi mulus 60fps dengan waktu muat cepat untuk kebutuhan pitch klien agensi.",
      en: "Fluid 60fps animated portfolio built for high-impact creative studio client pitches.",
    },
    challenge: {
      id: "Website lama terlalu berat karena video tidak teroptimasi sehingga lambat dibuka saat presentasi klien.",
      en: "Unoptimized media slowed down the legacy site during live client pitches.",
    },
    solution: {
      id: "Arsitektur Next.js dengan optimasi media adaptif dan animasi GSAP ringan.",
      en: "Next.js architecture with adaptive media streaming and lightweight GSAP motion.",
    },
    impact: { id: "Waktu muat di bawah 0.8 detik", en: "Sub-0.8s page load" },
    techStack: ["Next.js", "GSAP Motion", "Tailwind CSS"],
    imageUrl: "/projects/fourjective.webp",
  },
];

export function getWorkBySlug(slug: string): WorkProjectItem | undefined {
  return WORKS_DATA.find((w) => w.slug === slug);
}
