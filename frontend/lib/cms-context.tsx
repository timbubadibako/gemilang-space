"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { heroContent, siteSettings, squadMembers } from "@/data/site-content";
import { blogPosts, BlogPost } from "@/data/blog-posts";

export interface WorksSliderItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface HighlightedWorkItem {
  id: string;
  client: string;
  category: string;
  title: { id: string; en: string };
  badge: { id: string; en: string };
  tags: string[];
  imageUrl: string;
  bgColor: string;
  caseUrl: string;
}

export interface TestimonialItem {
  id: string;
  brand: string;
  badge?: string;
  quote: { id: string; en: string };
  author: string;
  role: string;
  avatarUrl?: string;
  initials?: string;
  coverImage?: string;
  brandColor?: string;
}

export interface FAQItemData {
  id: string;
  question: { id: string; en: string };
  answer: { id: string; en: string };
}

export interface BentoStatData {
  companiesCount: string;
  companiesLabel: { id: string; en: string };
  projectsCount: string;
  projectsLabel: { id: string; en: string };
}

export interface HeroMediaData {
  teamCardImage: string;
  teamCardCaption: string;
  squadMembers: typeof squadMembers;
}

export interface FooterConfigData {
  address: string;
  copyrightYear: string;
  badgeText: string;
  socials: { name: string; href: string }[];
}

export interface HeroCardData {
  eyebrow: { id: string; en: string };
  headlineLead: { id: string; en: string };
  headlineLeadMuted: { id: string; en: string };
  rotatingWords: { id: string[]; en: string[] };
  headlineTailMuted: { id: string; en: string };
  headlineTailBold: { id: string; en: string };
  description: { id: string; en: string };
  ctaPrimary: { id: string; en: string };
  ctaSecondary: { id: string; en: string };
  highlightedClients: string[];
  warrantyLabel: string;
  warrantyTitle: string;
}

export interface PricingBasePlanItem {
  id: string;
  label: { id: string; en: string };
  price: number;
  unit: { id: string; en: string };
}

export interface PricingAddonItem {
  id: string;
  name: { id: string; en: string };
  price: number;
}

export interface PricingBuilderData {
  basePlans: PricingBasePlanItem[];
  addons: PricingAddonItem[];
  alwaysIncluded: { id: string[]; en: string[] };
}

export interface ContactConfigData {
  eyebrow: { id: string; en: string };
  heading: { id: string; en: string };
  subtitle: { id: string; en: string };
  serviceOptions: string[];
  budgetOptions: string[];
}

export interface CMSDataState {
  meta: typeof siteSettings;
  heroCopy: typeof heroContent;
  heroCard: HeroCardData;
  pricingBuilder: PricingBuilderData;
  contactConfig: ContactConfigData;
  heroMedia: HeroMediaData;
  bentoStats: BentoStatData;
  worksSlider: WorksSliderItem[];
  highlightedWorks: HighlightedWorkItem[];
  testimonials: TestimonialItem[];
  faqs: FAQItemData[];
  blogPosts: BlogPost[];
  footer: FooterConfigData;
}

const defaultSliderItems: WorksSliderItem[] = [
  {
    id: "p-1",
    title: "Fermion Roastery E-Commerce & Stok",
    category: "E-Commerce & Inventori",
    imageUrl: "/projects/fermion-roastery.webp",
  },
  {
    id: "p-2",
    title: "David Beckham POS & Kasir Toko",
    category: "POS Kasir & Barcode",
    imageUrl: "/projects/david-pos.webp",
  },
  {
    id: "p-3",
    title: "Portal Desa Digital & Surat Online",
    category: "Civic Tech & GovTech",
    imageUrl: "/projects/desa-digital.webp",
  },
  {
    id: "p-4",
    title: "Qiyar Media QFlow ERP & Produksi",
    category: "Enterprise System & ERP",
    imageUrl: "/projects/qiyar-media.webp",
  },
  {
    id: "p-5",
    title: "Fourjective Creative Studio Platform",
    category: "Creative Agency Platform",
    imageUrl: "/projects/fourjective.webp",
  },
  {
    id: "p-6",
    title: "Sobat Ngaji Mobile EdTech App",
    category: "Flutter Cross-Platform",
    imageUrl: "/projects/sobat-ngaji.webp",
  },
];

const defaultHighlightedWorks: HighlightedWorkItem[] = [
  {
    id: "pt-david-pos",
    client: "PT DAVID BECKHAM",
    category: "POS KASIR & HARDWARE",
    title: {
      id: "Sistem kasir toko offline-first, scanner barcode & timbangan RS232",
      en: "Offline-first retail POS, barcode scanner & RS232 digital scale",
    },
    badge: {
      id: "TERVERIFIKASI PRODUKSI",
      en: "PRODUCTION VERIFIED",
    },
    tags: ["OFFLINE-FIRST", "DEXIE.JS LOCAL DB", "WEBSERIAL RS232", "THERMAL PRINTING"],
    imageUrl: "/projects/david-pos.webp",
    bgColor: "#FFFFFF",
    caseUrl: "/#works",
  },
  {
    id: "fermion-roastery",
    client: "FERMION COFFEE ROASTERY",
    category: "SPECIALTY E-COMMERCE",
    title: {
      id: "Toko online specialty coffee beans, stok riil & payment gateway otomatis",
      en: "Specialty coffee beans e-commerce, real-time inventory & automated payments",
    },
    badge: {
      id: "TRANSAKSI OTOMATIS",
      en: "AUTOMATED CHECKOUT",
    },
    tags: ["NEXT.JS 16", "SUPABASE POSTGRES", "XENDIT GATEWAY", "BITESHIP LOGISTICS"],
    imageUrl: "/projects/fermion-roastery.webp",
    bgColor: "#F4F6F8",
    caseUrl: "/#works",
  },
  {
    id: "desa-digital-cikalahang",
    client: "DESA DIGITAL CIKALAHANG",
    category: "CIVIC TECH & GOVTECH",
    title: {
      id: "Portal pelayanan surat digital warga, kependudukan & transparansi desa",
      en: "Digital citizen document portal, population registry & village governance",
    },
    badge: {
      id: "LAYANAN PUBLIK 24/7",
      en: "24/7 PUBLIC PORTAL",
    },
    tags: ["CIVIC TECH", "FAST WEB PLATFORM", "SUPABASE RLS", "MOBILE FRIENDLY"],
    imageUrl: "/projects/desa-digital.webp",
    bgColor: "#FFFFFF",
    caseUrl: "/#works",
  },
];

const defaultTestimonials: TestimonialItem[] = [
  {
    id: "fermion-roastery",
    brand: "Fermion Roastery",
    badge: "E-COMMERCE & INVENTORI",
    quote: {
      id: "Integrasi sistem toko online dan kasirnya sangat rapi. Stok biji kopi langsung tersinkron real-time, dan pembayaran via QRIS serta transfer bank terverifikasi otomatis tanpa cek mutasi manual.",
      en: "The e-commerce and inventory system integration is rock solid. Coffee bean stock syncs in real time, and automated payments process cleanly without manual verification.",
    },
    author: "Tim Manajemen Fermion",
    role: "Specialty Coffee Roastery, Kuningan",
    initials: "FR",
    brandColor: "bg-[#1E3A2F]",
    coverImage: "/projects/fermion-roastery.webp",
  },
  {
    id: "pt-david-pos",
    brand: "PT David Beckham",
    badge: "POS KASIR & HARDWARE",
    quote: {
      id: "Sistem kasir offline-first Gemilang menyelamatkan transaksi toko saat jaringan internet drop. Scanner barcode dan timbangan digital RS-232 langsung terdeteksi tanpa konfigurasi rumit.",
      en: "Gemilang's offline-first POS keeps retail checkout running even during network outages. Barcode scanners and RS-232 digital scales connect instantly.",
    },
    author: "Direktur Operasional",
    role: "Retail & Distribusi Bahan Baku",
    initials: "DB",
    brandColor: "bg-[#0A192F]",
  },
  {
    id: "desa-digital-cikalahang",
    brand: "Desa Digital Cikalahang",
    badge: "PELAYANAN PUBLIK 24/7",
    quote: {
      id: "Pengurusan surat menyurat warga kini jauh lebih cepat dan tertib. Warga dapat mengajukan permohonan surat langsung dari ponsel dan aparat desa memverifikasi dokumen secara terpusat.",
      en: "Citizen administrative requests are now handled faster and transparently. Residents submit requests directly from their phones with centralized verification.",
    },
    author: "Aparatur Pelayanan Desa",
    role: "Pemerintahan Desa Cikalahang",
    initials: "DC",
    brandColor: "bg-[#047857]",
  },
];

const defaultFaqs: FAQItemData[] = [
  {
    id: "faq-1",
    question: {
      id: "Apa saja yang saya dapatkan di Paket Starter UMKM Rp 1.500.000?",
      en: "What do I get in the IDR 1.5M Starter MSME package?",
    },
    answer: {
      id: "Anda mendapatkan website profesional yang responsif (rapi di HP, tablet, laptop), etalase katalog produk, integrasi tombol WhatsApp order kilat, konfigurasi domain & cloud hosting cepat, serta garansi resmi 30 hari bug-free. Siap online dalam 3-5 hari kerja.",
      en: "You receive a responsive website, product catalog showcase, direct WhatsApp order checkout, fast domain & hosting configuration, and a 30-day bug-free warranty. Ready in 3-5 business days.",
    },
  },
  {
    id: "faq-2",
    question: {
      id: "Bagaimana cara kerja Sistem Kasir (POS) Rp 3.500.000?",
      en: "How does the IDR 3.5M POS & Cashier System work?",
    },
    answer: {
      id: "Sistem kasir kami dapat dioperasikan di tablet, laptop, dan HP. Mendukung scan barcode produk, cetak nota struk printer thermal (Bluetooth & USB), rekap stok barang otomatis, pembagian hak akses kasir vs owner, dan laporan laba-rugi realtime.",
      en: "Our POS runs on tablets, laptops, and mobile phones. Supports barcode scanning, thermal receipt printing, automated inventory ledger, cashier permissions, and realtime P&L reports.",
    },
  },
  {
    id: "faq-3",
    question: {
      id: "Apa itu Tim Remote Developer Bulanan Rp 4.000.000 / bulan?",
      en: "What is the IDR 4M/mo Dedicated Tech Squad model?",
    },
    answer: {
      id: "Solusi sewa tim engineer profesional bulanan. Anda memiliki tim IT sendiri tanpa beban rekrutmen kantor, gaji bulanan puluhan juta, atau THR. Bebas request fitur baru, otomasi bisnis, perbaikan bug, dan maintenance server 24/7.",
      en: "Hire an on-demand senior engineering squad on a monthly retainer. No recruitment overhead, no full-time payroll burden. Submit unlimited feature backlogs, automation requests, and server upkeep.",
    },
  },
  {
    id: "faq-4",
    question: {
      id: "Apakah source code dan database 100% menjadi milik saya?",
      en: "Do I retain 100% ownership of source code and data?",
    },
    answer: {
      id: "Ya, mutlak 100% milik Anda. Kami tidak mengunci (vendor lock-in) bisnis Anda. Seluruh source code, kredensial domain, dan akses database diserahterimakan penuh secara transparan.",
      en: "Yes, 100% absolute ownership. No proprietary vendor lock-in. All codebase, credentials, and databases are formally handed over to your ownership.",
    },
  },
  {
    id: "faq-5",
    question: {
      id: "Apakah ada garansi jika sistem mengalami error setelah serah terima?",
      en: "Is there a warranty if bugs appear post-launch?",
    },
    answer: {
      id: "Ya, setiap proyek Gemilang Space dilindungi Garansi Resmi 30 Hari Bug-Free penuh sejak tanggal serah terima & live deploy.\n\nCakupan garansi gratis 100% meliputi:\n1. Perbaikan bug fungsi dan alur sistem yang tidak sesuai spesifikasi awal.\n2. Penanganan broken links, kegagalan request database, atau kendala payment gateway.\n3. Koreksi glitch tampilan visual pada ponsel, tablet, dan desktop.\n4. Bantuan troubleshooting konfigurasi domain & cloud hosting.\n\nPenanganan prioritas: Laporan bug diproses maksimal dalam 1x24 jam kerja tanpa biaya tambahan apapun.",
      en: "Yes, every project includes an official 30-Day Bug-Free Warranty starting from live deployment and formal handover.\n\n100% Free Coverage includes:\n1. Functional fixes for any logic discrepancy from initial specifications.\n2. Resolution of broken links, database errors, or payment gateway issues.\n3. Visual layout glitch corrections across mobile, tablet, and desktop viewports.\n4. Troubleshooting support for cloud server and domain configuration.\n\nPriority response: Bug reports are addressed within 1x24 business hours at zero extra charge.",
    },
  },
  {
    id: "faq-6",
    question: {
      id: "Bagaimana alur pembayaran dan mulainya proyek?",
      en: "What is the payment flow and kickoff timeline?",
    },
    answer: {
      id: "Alur sangat sederhana & aman: Konsultasi kebutuhan via WhatsApp → kami kirimkan invoice resmi & rincian pengerjaan → DP 50% untuk mulai pengerjaan → review demo prototipe sistem → pelunasan 50% dan serah terima penuh.",
      en: "Simple transparent flow: Consult requirements via WhatsApp → receive scope invoice → 50% deposit kickoff → prototype review → 50% final balance and formal handover.",
    },
  },
];

const defaultFooter: FooterConfigData = {
  address: "Kuningan & Cirebon, Jawa Barat • Layanan Remote Seluruh Indonesia",
  copyrightYear: "2026",
  badgeText: "Your tech friend",
  socials: [
    { name: "X.COM", href: "https://x.com" },
    { name: "LINKEDIN", href: "https://linkedin.com" },
    { name: "FRAMER", href: "https://framer.com" },
    { name: "BEHANCE", href: "https://behance.net" },
    { name: "DRIBBBLE", href: "https://dribbble.com" },
    { name: "INSTAGRAM", href: "https://instagram.com" },
  ],
};

const defaultHeroCard: HeroCardData = {
  eyebrow: {
    id: "YOUR TECH FRIEND · STUDIO TEKNOLOGI",
    en: "YOUR TECH FRIEND · TECH STUDIO",
  },
  headlineLead: { id: "Lagi mau bangun", en: "What are you looking" },
  headlineLeadMuted: { id: "sistem apa nih?", en: "to build next?" },
  rotatingWords: {
    id: [
      "Website Toko & Katalog Cepat",
      "Sistem Kasir (POS) & Stok",
      "Aplikasi Mobile untuk Pelanggan",
      "Otomasi Chat & Alur WhatsApp",
      "Software Custom Sesuai Alur",
    ],
    en: [
      "Fast Business Websites",
      "Retail POS & Inventory",
      "Customer Mobile Apps",
      "WhatsApp & Workflow Automation",
      "Custom Business Software",
    ],
  },
  headlineTailMuted: { id: "Ceritain aja, biar kami", en: "Tell us the idea," },
  headlineTailBold: { id: "yang bantu wujudkan.", en: "we'll handle the tech." },
  description: {
    id: "Nggak perlu pusing soal teknis. Gemilang hadir sebagai partner teknologi yang enak diajak ngobrol — bantu bisnismu bikin website cepat, sistem kasir toko, sampai aplikasi custom yang beneran kepakai sehari-hari.",
    en: "No tech jargon, no overcomplication. Gemilang is the tech friend you can actually talk to — helping your business ship fast websites, reliable POS systems, and custom apps built for everyday operations.",
  },
  ctaPrimary: { id: "Ngobrol Gratis", en: "Let's Chat" },
  ctaSecondary: { id: "Lihat Karya Kami", en: "See Our Work" },
  highlightedClients: [
    "Fermion Roastery",
    "PT DAVID (POS)",
    "Desa Digital",
    "Qiyar Media (ERP)",
  ],
  warrantyLabel: "GARANSI RESMI",
  warrantyTitle: "30-Day Bug Free",
};

const defaultPricingBuilder: PricingBuilderData = {
  basePlans: [
    { id: "starter", label: { id: "Website Cepat", en: "Fast Website" }, price: 1500000, unit: { id: "/proyek", en: "/project" } },
    { id: "pos", label: { id: "Sistem Kasir POS", en: "Retail POS" }, price: 3500000, unit: { id: "/proyek", en: "/project" } },
    { id: "dedicated", label: { id: "Dedicated IT", en: "Dedicated Squad" }, price: 4000000, unit: { id: "/bulan", en: "/month" } },
  ],
  addons: [
    { id: "wa-bot", name: { id: "Otomasi Order & Bot WhatsApp", en: "WhatsApp Order Automation" }, price: 750000 },
    { id: "payment", name: { id: "Payment Gateway (QRIS / VA)", en: "Payment Gateway (QRIS / VA)" }, price: 750000 },
    { id: "analytics", name: { id: "Dashboard Admin & Laporan", en: "Admin Dashboard & Analytics" }, price: 1000000 },
    { id: "thermal", name: { id: "Integrasi Printer Thermal & Barcode", en: "Thermal Printer & Barcode" }, price: 500000 },
    { id: "seo", name: { id: "Optimasi SEO & Google Indexing", en: "SEO & Google Indexing" }, price: 500000 },
    { id: "care", name: { id: "Maintenance & Backup 6 Bulan", en: "6-Month Care & Backups" }, price: 1000000 },
  ],
  alwaysIncluded: {
    id: [
      "Desain responsif (HP, Tablet, Desktop)",
      "Setup domain & cloud hosting siap pakai",
      "Garansi Bug-Free 30 Hari resmi",
      "Grup WhatsApp langsung bareng tim engineer",
    ],
    en: [
      "Responsive across Mobile, Tablet & Desktop",
      "Domain & cloud hosting ready to launch",
      "Official 30-Day Bug-Free warranty",
      "Direct WhatsApp channel with our engineers",
    ],
  },
};

const defaultContactConfig: ContactConfigData = {
  eyebrow: { id: "NGOBROL YUK", en: "LET'S TALK" },
  heading: {
    id: "Ceritain aja sistem apa yang lagi mau kamu bangun.",
    en: "Tell us what you're looking to build.",
  },
  subtitle: {
    id: "Mau bikin website cepat, sistem kasir toko, otomasi WhatsApp, atau butuh partner IT bulanan — isi singkat di bawah, langsung nyambung ke tim kami.",
    en: "Whether a fast website, retail POS, WhatsApp automation, or a monthly tech squad — drop a quick note below and connect directly with our engineers.",
  },
  serviceOptions: [
    "Website & Toko Cepat (Mulai 1.5 Jt)",
    "Sistem Kasir POS & Stok (Mulai 3.5 Jt)",
    "Aplikasi Web / Mobile Custom",
    "Otomasi WhatsApp & Alur Kerja",
    "Dedicated IT Partner (4 Jt/bln)",
  ],
  budgetOptions: [
    "Rp 1.5 Jt – Rp 3 Jt",
    "Rp 3 Jt – Rp 7 Jt",
    "Rp 7 Jt – Rp 15 Jt",
    "Di atas Rp 15 Jt",
    "Retainer Bulanan (Rp 4 Jt/bln)",
  ],
};

const defaultCMSData: CMSDataState = {
  meta: siteSettings,
  heroCopy: heroContent,
  heroCard: defaultHeroCard,
  pricingBuilder: defaultPricingBuilder,
  contactConfig: defaultContactConfig,
  heroMedia: {
    teamCardImage: "https://framerusercontent.com/images/Q1nGlUmv7vVS6li66XKTFlMrIbk.png?width=1536&height=1536",
    teamCardCaption: "Tim Remote Developer Rp 4 Jt/bln",
    squadMembers: squadMembers,
  },
  bentoStats: {
    companiesCount: "0 Mitra Bisnis",
    companiesLabel: {
      id: "Tercatat di sistem operasional studio.",
      en: "Recorded in studio operational database.",
    },
    projectsCount: "0 Proyek Rilis",
    projectsLabel: {
      id: "Data terverifikasi aktif di produksi.",
      en: "Verified active deployments in production.",
    },
  },
  worksSlider: defaultSliderItems,
  highlightedWorks: defaultHighlightedWorks,
  testimonials: defaultTestimonials,
  faqs: defaultFaqs,
  blogPosts: blogPosts,
  footer: defaultFooter,
};

export function mergeCloudCMSData(cloud: Record<string, unknown> | null | undefined): CMSDataState {
  if (!cloud || typeof cloud !== "object") return defaultCMSData;
  if (cloud.master_cms_state && typeof cloud.master_cms_state === "object") {
    return {
      ...defaultCMSData,
      ...(cloud.master_cms_state as Partial<CMSDataState>),
    };
  }
  const updated: CMSDataState = { ...defaultCMSData };
  if (cloud.meta && typeof cloud.meta === "object") {
    updated.meta = { ...updated.meta, ...(cloud.meta as Partial<typeof siteSettings>) };
  }
  if (cloud.heroCopy && typeof cloud.heroCopy === "object") {
    updated.heroCopy = { ...updated.heroCopy, ...(cloud.heroCopy as Partial<typeof heroContent>) };
  }
  if (cloud.heroCard && typeof cloud.heroCard === "object") {
    updated.heroCard = { ...updated.heroCard, ...(cloud.heroCard as Partial<HeroCardData>) };
  }
  if (cloud.pricingBuilder && typeof cloud.pricingBuilder === "object") {
    updated.pricingBuilder = {
      ...updated.pricingBuilder,
      ...(cloud.pricingBuilder as Partial<PricingBuilderData>),
    };
  }
  if (cloud.contactConfig && typeof cloud.contactConfig === "object") {
    updated.contactConfig = {
      ...updated.contactConfig,
      ...(cloud.contactConfig as Partial<ContactConfigData>),
    };
  }
  if (cloud.heroMedia && typeof cloud.heroMedia === "object") {
    updated.heroMedia = { ...updated.heroMedia, ...(cloud.heroMedia as Partial<HeroMediaData>) };
  }
  if (cloud.bentoStats && typeof cloud.bentoStats === "object") {
    updated.bentoStats = { ...updated.bentoStats, ...(cloud.bentoStats as Partial<BentoStatData>) };
  }
  if (Array.isArray(cloud.worksSlider)) updated.worksSlider = cloud.worksSlider as WorksSliderItem[];
  if (Array.isArray(cloud.highlightedWorks)) updated.highlightedWorks = cloud.highlightedWorks as HighlightedWorkItem[];
  if (Array.isArray(cloud.testimonials)) updated.testimonials = cloud.testimonials as TestimonialItem[];
  if (Array.isArray(cloud.faqs)) updated.faqs = cloud.faqs as FAQItemData[];
  if (Array.isArray(cloud.blogPosts)) updated.blogPosts = cloud.blogPosts as BlogPost[];
  if (cloud.footer && typeof cloud.footer === "object") {
    updated.footer = { ...updated.footer, ...(cloud.footer as Partial<FooterConfigData>) };
  }
  return updated;
}

const CMS_STORAGE_KEY = "gemilang_cms_state_v2";

interface CMSContextType {
  cms: CMSDataState;
  cloudSyncStatus: "idle" | "syncing" | "synced" | "error";
  lastCloudSync: Date | null;
  updateMeta: (meta: Partial<typeof siteSettings>) => void;
  updateHeroCopy: (heroCopy: Partial<typeof heroContent>) => void;
  updateHeroCard: (heroCard: Partial<HeroCardData>) => void;
  updatePricingBuilder: (pricingBuilder: Partial<PricingBuilderData>) => void;
  updateContactConfig: (contactConfig: Partial<ContactConfigData>) => void;
  updateHeroMedia: (hero: Partial<HeroMediaData>) => void;
  updateBentoStats: (stats: Partial<BentoStatData>) => void;
  updateWorksSlider: (slider: WorksSliderItem[]) => void;
  updateHighlightedWorks: (works: HighlightedWorkItem[]) => void;
  updateTestimonials: (testimonials: TestimonialItem[]) => void;
  updateFAQs: (faqs: FAQItemData[]) => void;
  updateBlogPosts: (posts: BlogPost[]) => void;
  updateFooter: (footer: Partial<FooterConfigData>) => void;
  resetToDefault: () => void;
  forceSyncToCloud: () => Promise<boolean>;
  triggerRevalidate: () => Promise<boolean>;
}

const CMSContext = createContext<CMSContextType | null>(null);

export const CMSProvider: React.FC<{
  children: React.ReactNode;
  initialData?: CMSDataState;
  disableClientFetch?: boolean;
}> = ({ children, initialData, disableClientFetch = false }) => {
  const [cms, setCms] = useState<CMSDataState>(initialData ?? defaultCMSData);
  const [isLoaded, setIsLoaded] = useState(Boolean(initialData));
  const [cloudSyncStatus, setCloudSyncStatus] = useState<"idle" | "syncing" | "synced" | "error">(
    initialData ? "synced" : "idle"
  );
  const [lastCloudSync, setLastCloudSync] = useState<Date | null>(null);

  // Sync when server-provided initialData changes (e.g. after router refresh)
  useEffect(() => {
    if (initialData) {
      setCms(initialData);
      setIsLoaded(true);
    }
  }, [initialData]);

  // Background Cloud Sync Helper
  const syncToCloud = async (key: string, content: unknown) => {
    setCloudSyncStatus("syncing");
    try {
      const res = await fetch("/api/admin/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, content }),
      });
      if (res.ok) {
        setCloudSyncStatus("synced");
        setLastCloudSync(new Date());
      } else {
        setCloudSyncStatus("idle");
      }
    } catch {
      setCloudSyncStatus("idle");
    }
  };

  // 1. Initial Load: Skip client fetch if server-rendered ISR data is already injected
  useEffect(() => {
    if (disableClientFetch) return;

    try {
      const stored = localStorage.getItem(CMS_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setCms((prev) => ({ ...prev, ...parsed }));
      }
    } catch {}
    setIsLoaded(true);

    // Fetch fresh data from Supabase Cloud (used in /admin and non-ISR routes)
    fetch("/api/admin/cms")
      .then((res) => (res.ok ? res.json() : null))
      .then((result) => {
        if (result?.success && result?.data) {
          setCms(mergeCloudCMSData(result.data));
          setCloudSyncStatus("synced");
          setLastCloudSync(new Date());
        }
      })
      .catch(() => {
        // Fallback gracefully to offline cache
      });
  }, [disableClientFetch]);

  // 2. Persist to LocalStorage whenever state changes (admin editing buffer)
  useEffect(() => {
    if (!isLoaded || disableClientFetch) return;
    try {
      localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(cms));
    } catch {}
  }, [cms, isLoaded, disableClientFetch]);

  const updateMeta = (meta: Partial<typeof siteSettings>) => {
    setCms((prev) => {
      const next = { ...prev.meta, ...meta };
      syncToCloud("meta", next);
      return { ...prev, meta: next };
    });
  };

  const updateHeroCopy = (heroCopy: Partial<typeof heroContent>) => {
    setCms((prev) => {
      const next = { ...prev.heroCopy, ...heroCopy };
      syncToCloud("heroCopy", next);
      return { ...prev, heroCopy: next };
    });
  };

  const updateHeroCard = (heroCard: Partial<HeroCardData>) => {
    setCms((prev) => {
      const next = { ...prev.heroCard, ...heroCard };
      syncToCloud("heroCard", next);
      return { ...prev, heroCard: next };
    });
  };

  const updatePricingBuilder = (pricingBuilder: Partial<PricingBuilderData>) => {
    setCms((prev) => {
      const next = { ...prev.pricingBuilder, ...pricingBuilder };
      syncToCloud("pricingBuilder", next);
      return { ...prev, pricingBuilder: next };
    });
  };

  const updateContactConfig = (contactConfig: Partial<ContactConfigData>) => {
    setCms((prev) => {
      const next = { ...prev.contactConfig, ...contactConfig };
      syncToCloud("contactConfig", next);
      return { ...prev, contactConfig: next };
    });
  };

  const updateHeroMedia = (hero: Partial<HeroMediaData>) => {
    setCms((prev) => {
      const next = { ...prev.heroMedia, ...hero };
      syncToCloud("heroMedia", next);
      return { ...prev, heroMedia: next };
    });
  };

  const updateBentoStats = (stats: Partial<BentoStatData>) => {
    setCms((prev) => {
      const next = { ...prev.bentoStats, ...stats };
      syncToCloud("bentoStats", next);
      return { ...prev, bentoStats: next };
    });
  };

  const updateWorksSlider = (worksSlider: WorksSliderItem[]) => {
    setCms((prev) => {
      syncToCloud("worksSlider", worksSlider);
      return { ...prev, worksSlider };
    });
  };

  const updateHighlightedWorks = (highlightedWorks: HighlightedWorkItem[]) => {
    setCms((prev) => {
      syncToCloud("highlightedWorks", highlightedWorks);
      return { ...prev, highlightedWorks };
    });
  };

  const updateTestimonials = (testimonials: TestimonialItem[]) => {
    setCms((prev) => {
      syncToCloud("testimonials", testimonials);
      return { ...prev, testimonials };
    });
  };

  const updateFAQs = (faqs: FAQItemData[]) => {
    setCms((prev) => {
      syncToCloud("faqs", faqs);
      return { ...prev, faqs };
    });
  };

  const updateBlogPosts = (blogPosts: BlogPost[]) => {
    setCms((prev) => {
      syncToCloud("blogPosts", blogPosts);
      return { ...prev, blogPosts };
    });
  };

  const updateFooter = (footer: Partial<FooterConfigData>) => {
    setCms((prev) => {
      const next = { ...prev.footer, ...footer };
      syncToCloud("footer", next);
      return { ...prev, footer: next };
    });
  };

  const forceSyncToCloud = async (): Promise<boolean> => {
    setCloudSyncStatus("syncing");
    try {
      const res = await fetch("/api/admin/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullState: cms }),
      });
      if (res.ok) {
        setCloudSyncStatus("synced");
        setLastCloudSync(new Date());
        return true;
      }
      setCloudSyncStatus("error");
      return false;
    } catch {
      setCloudSyncStatus("error");
      return false;
    }
  };

  const triggerRevalidate = async (): Promise<boolean> => {
    setCloudSyncStatus("syncing");
    try {
      const res = await fetch("/api/admin/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "revalidate" }),
      });
      if (res.ok) {
        setCloudSyncStatus("synced");
        setLastCloudSync(new Date());
        return true;
      }
      setCloudSyncStatus("error");
      return false;
    } catch {
      setCloudSyncStatus("error");
      return false;
    }
  };

  const resetToDefault = () => {
    setCms(defaultCMSData);
    syncToCloud("master_cms_state", defaultCMSData);
    try {
      localStorage.removeItem(CMS_STORAGE_KEY);
    } catch {}
  };

  return (
    <CMSContext.Provider
      value={{
        cms,
        cloudSyncStatus,
        lastCloudSync,
        updateMeta,
        updateHeroCopy,
        updateHeroCard,
        updatePricingBuilder,
        updateContactConfig,
        updateHeroMedia,
        updateBentoStats,
        updateWorksSlider,
        updateHighlightedWorks,
        updateTestimonials,
        updateFAQs,
        updateBlogPosts,
        updateFooter,
        resetToDefault,
        forceSyncToCloud,
        triggerRevalidate,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (!context) {
    return {
      cms: defaultCMSData,
      cloudSyncStatus: "idle" as const,
      lastCloudSync: null,
      updateMeta: () => {},
      updateHeroCopy: () => {},
      updateHeroCard: () => {},
      updatePricingBuilder: () => {},
      updateContactConfig: () => {},
      updateHeroMedia: () => {},
      updateBentoStats: () => {},
      updateWorksSlider: () => {},
      updateHighlightedWorks: () => {},
      updateTestimonials: () => {},
      updateFAQs: () => {},
      updateBlogPosts: () => {},
      updateFooter: () => {},
      resetToDefault: () => {},
      forceSyncToCloud: async () => false,
      triggerRevalidate: async () => false,
    };
  }
  return context;
};
