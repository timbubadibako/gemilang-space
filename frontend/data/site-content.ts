import { HeroContent, NavItem, SiteSettings, SquadMember } from "@/types/content";

export const siteSettings: SiteSettings = {
  siteName: "gemilang",
  whatsappNumber: "6285722045801",
  contactEmail: "pjrlywm@gmail.com",
  defaultLanguage: "id",
};

export const navItems: NavItem[] = [
  {
    id: "work",
    label: { id: "Karya", en: "Works" },
    href: "/works",
    hasDropdown: true,
  },
  {
    id: "services",
    label: { id: "Layanan", en: "Services" },
    href: "/services",
  },
  {
    id: "blog",
    label: { id: "Catatan", en: "Notes" },
    href: "/blog",
  },
  {
    id: "studio",
    label: { id: "Studio", en: "Studio" },
    href: "/about",
    hasDropdown: true,
  },
];

export const heroContent: HeroContent = {
  eyebrow: {
    id: "REKAYASA SISTEM DIGITAL, POS KASIR & OTOMASI BISNIS",
    en: "DIGITAL ENGINEERING, POS SYSTEMS & BUSINESS AUTOMATION",
  },
  headlinePrefix: {
    id: "Stop pusing urus IT.",
    en: "Zero IT hassle.",
  },
  headlineFaded1: {
    id: "Kami bangun & kelola",
    en: "We build & run",
  },
  headlineMid: {
    id: "Sistem Digital,",
    en: "Digital Systems,",
  },
  headlineFaded2: {
    id: "dan",
    en: "and",
  },
  headlineEnd: {
    id: "Aplikasi Bisnis",
    en: "Business Apps",
  },
  headlineFaded3: {
    id: "mulai dari Rp 1.5 Jt.",
    en: "starting from IDR 1.5M.",
  },
  ctaPrimary: {
    id: "Konsultasi Cepat (WA)",
    en: "Quick Consult (WA)",
  },
  ctaSecondary: {
    id: "Lihat Hasil Karya",
    en: "View Case Studies",
  },
  description: {
    id: "Gemilang Space adalah partner teknologi founder-led untuk pemilik bisnis, UMKM, dan startup. Kami membangun website toko cepat, sistem kasir (POS), integrasi notifikasi WhatsApp, hingga tim engineering on-demand tanpa beban rekrutmen in-house.",
    en: "Gemilang Space is a founder-led engineering studio for business owners, MSMEs, and startups. We deliver ultra-fast web stores, point-of-sale systems, WhatsApp automation, and dedicated engineering squads with zero hiring overhead.",
  },
  clientLogos: [
    { name: "fermion" },
    { name: "david-beckham" },
    { name: "desa-digital" },
    { name: "lari-app" },
  ],
  clubCard: {
    badge: "TIM ON-DEMAND",
    title: {
      id: "Dedicated IT Partner",
      en: "Dedicated Tech Team",
    },
    description: {
      id: "Sewa tim engineer penuh waktu dengan sistem sprint bulanan. Rp 4 Jt/bln, siap handle semua kebutuhan IT Anda.",
      en: "Hire a full-time senior engineering squad with flexible monthly sprints. IDR 4M/mo, ready to scale your tech.",
    },
    buttonText: {
      id: "Konsultasi Tim IT",
      en: "Hire IT Squad",
    },
    href: "#pricing",
  },
  featuredProject: {
    tag: "PORTOFOLIO UTAMA",
    title: {
      id: "Sistem Kasir & POS David Beckham",
      en: "David Beckham POS System",
    },
    subtitle: {
      id: "POS kasir toko modern: scan barcode, cetak nota struk thermal, dan rekap keuangan otomatis.",
      en: "Modern retail POS: barcode scanning, thermal receipt printing, and real-time financial ledger.",
    },
    imageUrl: "https://images.unsplash.com/photo-1556742049-0a67e5572293?auto=format&fit=crop&w=1200&q=80",
    videoUrl: "",
    href: "#works",
  },
};

export const squadMembers: SquadMember[] = [
  {
    id: "squad-1",
    name: "Syifa Pajril Yaum",
    role: {
      id: "Founder & Lead Architect",
      en: "Founder & Lead Architect",
    },
    description: {
      id: "Arah arsitektur sistem, rekayasa software & delivery produk.",
      en: "System architecture, software engineering & product delivery.",
    },
    image: "/founder.png",
    accentColor: "text-[#00E1BA]",
  },
  {
    id: "squad-2",
    name: "M Rangga Tejasaputra",
    role: {
      id: "Software Engineer",
      en: "Software Engineer",
    },
    description: {
      id: "Rekayasa aplikasi web, sistem data & performa backend.",
      en: "Web applications, data systems & backend performance.",
    },
    image: "/founder.png",
    accentColor: "text-emerald-400",
  },
  {
    id: "squad-3",
    name: "Ade Dwi Heryatna",
    role: {
      id: "Software Engineer",
      en: "Software Engineer",
    },
    description: {
      id: "Pengembangan antarmuka, reaktivitas frontend & integrasi API.",
      en: "Frontend interfaces, UI reactivity & API integrations.",
    },
    image: "/founder.png",
    accentColor: "text-cyan-400",
  },
  {
    id: "squad-4",
    name: "Pandu Satya Darma",
    role: {
      id: "Software Engineer",
      en: "Software Engineer",
    },
    description: {
      id: "Logika bisnis, otomasi sistem & keandalan infrastruktur.",
      en: "Business logic, workflow automations & system reliability.",
    },
    image: "/founder.png",
    accentColor: "text-teal-400",
  },
  {
    id: "squad-5",
    name: "Iqbal Zaidan",
    role: {
      id: "Software Engineer",
      en: "Software Engineer",
    },
    description: {
      id: "Implementasi fitur, pengujian sistem & integrasi layanan.",
      en: "Feature implementation, system verification & integrations.",
    },
    image: "/founder.png",
    accentColor: "text-amber-400",
  },
];
