"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteSettings } from "@/data/site-content";
import { GemilangLogo } from "@/components/ui/GemilangLogo";
import { Button } from "@/components/ui/button";
import { useCMS } from "@/lib/cms-context";

interface FooterProps {
  lang: "id" | "en";
}

export function Footer({ lang }: FooterProps) {
  const { cms } = useCMS();
  const footerData = cms.footer || {
    address: "Kuningan & Cirebon, Jawa Barat • Layanan Remote Seluruh Indonesia",
    copyrightYear: "2026",
    badgeText: "Dibangun dengan presisi rekayasa & integritas",
    socials: [
      { name: "X.COM", href: "https://x.com" },
      { name: "LINKEDIN", href: "https://linkedin.com" },
      { name: "FRAMER", href: "https://framer.com" },
      { name: "BEHANCE", href: "https://behance.net" },
      { name: "DRIBBBLE", href: "https://dribbble.com" },
      { name: "INSTAGRAM", href: "https://instagram.com" },
    ],
  };
  const categories = [
    "SISTEM KASIR (POS)",
    "WEBSITE TOKO CEPAT",
    "OTOMASI WHATSAPP",
    "APLIKASI MOBILE",
    "CHATBOT AI",
    "TIM IT ON-DEMAND",
    "SUPABASE & POSTGRES",
    "NEXT.JS & FLUTTER",
  ];

  const caseStudies = [
    { title: "Fermion Roastery — E-Commerce Kopi Specialty & Multi-Gudang", highlight: "(+300% Sales)" },
    { title: "David Beckham Store — Sistem Kasir POS & Rekap Struk Thermal", highlight: "(Hemat 12 Jam/Pekan)" },
    { title: "Portal Desa Digital — Pelayanan Surat Online Warga & Administrasi", highlight: "(10.000+ Warga)" },
    { title: "Lari App — Pelacak Rute GPS, Leaderboard & Offline Sync", highlight: "(Ringan & Presisi)" },
  ];

  const socialPills = [
    { name: "X.COM", href: "https://x.com" },
    { name: "LINKEDIN", href: "https://linkedin.com" },
    { name: "FRAMER", href: "https://framer.com" },
    { name: "BEHANCE", href: "https://behance.net" },
    { name: "DRIBBBLE", href: "https://dribbble.com" },
    { name: "CLUTCH", href: "https://clutch.co" },
    { name: "INSTAGRAM", href: "https://instagram.com" },
  ];

  const waUrl = `https://wa.me/${siteSettings.whatsappNumber}?text=${encodeURIComponent(
    lang === "id"
      ? "Halo Gemilang, saya ingin mendiskusikan proyek digital."
      : "Hello Gemilang, I would like to discuss a digital project."
  )}`;

  return (
    <footer className="relative w-full text-white pt-16 sm:pt-20 lg:pt-24 pb-0 overflow-hidden z-30 bg-[#04060A] border-t border-white/10">
      
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-[var(--theme-accent)]/15 to-transparent blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-8 relative z-10">
        
        {/* ============================================================== */}
        {/* ROW 1: BRAND LOGO + ABOUT + START A PROJECT & 3 NAV COLUMNS    */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 sm:pb-16 border-b border-white/10 items-start">
          
          {/* Left Column: Brand, Description, CTA Button */}
          <div className="lg:col-span-4 flex flex-col items-start">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group mb-6" aria-label="Gemilang Home">
              <GemilangLogo className="h-[34px] sm:h-[40px]" alt="Gemilang" />
            </Link>

            {/* Studio Narrative Description */}
            <p className="text-xs sm:text-[13px] text-neutral-400 leading-relaxed max-w-sm mb-4 font-normal">
              {lang === "id"
                ? "Partner teknologi yang enak diajak ngobrol — bantu bisnismu bikin website cepat, sistem kasir toko, otomasi WhatsApp, sampai aplikasi custom."
                : "Your tech friend for fast websites, retail POS systems, WhatsApp automation, and custom software built for daily operations."}
            </p>
            <span className="text-xs font-mono tracking-[0.2em] uppercase text-[var(--theme-accent)]">
              Your tech friend
            </span>
          </div>

          {/* Column 1: Gemilang Nav */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-sm sm:text-[15px] font-semibold text-white tracking-tight mb-4">
              Gemilang
            </h3>
            <div className="space-y-2.5 text-xs sm:text-[13px] text-neutral-300 font-normal">
              <div>
                <Link href="/about" className="hover:text-white transition-colors">
                  {lang === "id" ? "Tentang Kami" : "About"}
                </Link>
              </div>
              <div>
                <Link href="/about#careers" className="hover:text-white transition-colors">
                  {lang === "id" ? "Karir" : "Careers"}
                </Link>
              </div>
              <div>
                <Link href="/#works" className="hover:text-white transition-colors">
                  {lang === "id" ? "Karya (Studi Kasus)" : "Works (Case)"}
                </Link>
              </div>
              <div className="flex items-center gap-2">
                <Link href="/showcase" className="hover:text-white transition-colors">
                  Showcase
                </Link>
                <span className="text-[9px] font-mono uppercase bg-[var(--theme-accent)] text-[var(--theme-accent-text)] px-1.5 py-0.5 rounded font-bold leading-none">
                  NEW
                </span>
              </div>
              <div>
                <Link href="/#testimonials" className="hover:text-white transition-colors">
                  {lang === "id" ? "Testimoni Klien" : "Testimonials"}
                </Link>
              </div>
              <div>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog
                </Link>
              </div>
              <div>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  {lang === "id" ? "Kontak" : "Contact"}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Services Nav */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-sm sm:text-[15px] font-semibold text-white tracking-tight mb-4">
              {lang === "id" ? "Layanan" : "Services"}
            </h3>
            <div className="space-y-2.5 text-xs sm:text-[13px] text-neutral-300 font-normal">
              <div>
                <Link href="/services" className="hover:text-white transition-colors">
                  Product Design
                </Link>
              </div>
              <div>
                <Link href="/services" className="hover:text-white transition-colors">
                  Landing Page Design
                </Link>
              </div>
              <div>
                <Link href="/services" className="hover:text-white transition-colors">
                  UI/UX Design
                </Link>
              </div>
              <div>
                <Link href="/services" className="hover:text-white transition-colors">
                  Website Design
                </Link>
              </div>
              <div>
                <Link href="/services" className="hover:text-white transition-colors">
                  Design System Setup
                </Link>
              </div>
              <div>
                <Link href="/services" className="hover:text-white transition-colors">
                  UX Audit and Optimization
                </Link>
              </div>
              <div>
                <Link href="/services" className="hover:text-white transition-colors">
                  Mobile App Design
                </Link>
              </div>
            </div>
          </div>

          {/* Column 3: Design Subscription Nav */}
          <div className="lg:col-span-2 space-y-3.5">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-sm sm:text-[15px] font-semibold text-white tracking-tight">
                {lang === "id" ? "Langganan" : "Design Subscription"}
              </h3>
              <span className="text-[9px] font-mono uppercase bg-[var(--theme-accent)] text-[var(--theme-accent-text)] px-1.5 py-0.5 rounded font-bold leading-none">
                NEW
              </span>
            </div>
            <div className="space-y-2.5 text-xs sm:text-[13px] text-neutral-300 font-normal">
              <div>
                <Link href="/#pricing" className="hover:text-white transition-colors">
                  Brand Identity Design
                </Link>
              </div>
              <div>
                <Link href="/#pricing" className="hover:text-white transition-colors">
                  Logo Design
                </Link>
              </div>
              <div>
                <Link href="/#pricing" className="hover:text-white transition-colors">
                  Framer Development
                </Link>
              </div>
              <div>
                <Link href="/#pricing" className="hover:text-white transition-colors">
                  Growth &amp; Launch
                </Link>
              </div>
              <div>
                <Link href="/#pricing" className="hover:text-white transition-colors">
                  Pitch Deck Design
                </Link>
              </div>
              <div>
                <Link href="/#pricing" className="hover:text-white transition-colors">
                  Sales Deck Design
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* ROW 3: SOCIAL PILLS                                            */}
        {/* ============================================================== */}
        <div className="py-8 border-b border-white/10 flex flex-wrap items-center gap-2">
          {(footerData.socials || socialPills).map((p, idx) => (
            <a
              key={idx}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-mono font-medium text-neutral-300 hover:text-white bg-white/[0.04] hover:bg-white/10 border border-white/10 px-3.5 py-1.5 rounded-full transition-all"
            >
              {p.name}
            </a>
          ))}
        </div>

        {/* ============================================================== */}
        {/* ROW 4: LEGAL & CREDITS BAR                                     */}
        {/* ============================================================== */}
        <div className="pt-8 pb-10 sm:pb-14 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-neutral-400 font-normal">
          <div>
            <p className="font-semibold text-white text-[13px] sm:text-sm">
              © {footerData.copyrightYear || "2026"} Gemilang | All rights reserved.
            </p>
            <p className="text-[11px] text-neutral-400 mt-1.5">
              {footerData.address || "Kuningan & Cirebon, Jawa Barat • Layanan Remote Seluruh Indonesia"}
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-2 text-[11px]">
            <p className="font-semibold text-white flex items-center gap-1.5">
              {footerData.badgeText && footerData.badgeText !== "Dibangun dengan presisi rekayasa & integritas"
                ? footerData.badgeText
                : "Your tech friend"}
            </p>
            <div className="flex items-center gap-4 text-neutral-400">
              <Link href="/works" className="hover:text-white transition-colors">
                {lang === "id" ? "Karya" : "Works"}
              </Link>
              <Link href="/services" className="hover:text-white transition-colors">
                {lang === "id" ? "Layanan" : "Services"}
              </Link>
              <Link href="/blog" className="hover:text-white transition-colors">
                {lang === "id" ? "Catatan" : "Notes"}
              </Link>
              <Link href="/contact" className="hover:text-white transition-colors">
                {lang === "id" ? "Kontak" : "Contact"}
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* ============================================================== */}
      {/* ROW 5: GIANT SIGNATURE DISPLAY: GEMILANG WORDMARK              */}
      {/* ============================================================== */}
      <div className="w-full max-w-[1440px] mx-auto select-none overflow-hidden px-5 sm:px-7 lg:px-8 pt-2 pb-4 relative">
        <div
          className="w-full text-right pointer-events-none"
          style={{
            maskImage: "linear-gradient(0deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.95) 85%)",
            WebkitMaskImage: "linear-gradient(0deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.95) 85%)",
          }}
        >
          <span
            className="block font-semibold lowercase tracking-[-0.02em] leading-[0.88] text-white/80"
            style={{
              fontFamily: "var(--font-syne), 'Syne', sans-serif",
              fontSize: "clamp(2.4rem, 9.2vw, 8.4rem)",
            }}
          >
            gemilang
          </span>
        </div>
      </div>

    </footer>
  );
}
