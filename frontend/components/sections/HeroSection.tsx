"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { HeroContent } from "@/types/content";
import { Button } from "@/components/ui/button";
import { RotatingSolutionsText } from "@/components/ui/RotatingSolutionsText";
import { GradientWave } from "@/components/ui/gradient-wave";
import { useDaytimeTheme } from "@/lib/daytime-context";
import { useCMS } from "@/lib/cms-context";
import { Sunrise, Sun, Sunset, Moon, ShieldCheck, ArrowRight } from "lucide-react";

interface HeroSectionProps {
  content: HeroContent;
  lang: "id" | "en";
  whatsappNumber: string;
  onOpenEstimator?: (tier?: string) => void;
}

const solutionsId = [
  "Web Platform & SaaS",
  "Sistem Kasir (POS) & Inventori",
  "Aplikasi Mobile iOS & Android",
  "Otomasi Alur Kerja & WhatsApp",
  "Perangkat Lunak Kustom B2B",
];

const solutionsEn = [
  "Web Platforms & SaaS",
  "POS & Inventory Systems",
  "iOS & Android Mobile Apps",
  "Workflow & WhatsApp Automation",
  "Custom Enterprise Software",
];

export function HeroSection({
  content,
  lang,
  whatsappNumber,
  onOpenEstimator,
}: HeroSectionProps) {
  // Day-time context shared across the entire app
  const { currentTheme } = useDaytimeTheme();
  const { cms } = useCMS();
  const heroCard = cms.heroCard;
  const teamImg = cms.heroMedia.teamCardImage || "https://framerusercontent.com/images/Q1nGlUmv7vVS6li66XKTFlMrIbk.png?width=1536&height=1536";
  const teamCaption = cms.heroMedia.teamCardCaption || (lang === "id" ? "100% In-House Engineer • Tanpa Subkontrak" : "100% In-House Engineers • No Outsourcing");

  const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    lang === "id"
      ? "Halo Gemilang, saya ingin mendiskusikan roadmap produk dan kebutuhan solusi teknologi kami."
      : "Hello Gemilang, I'd like to talk about our product engineering and solutions roadmap."
  )}`;

  return (
    <section className="w-full flex-1 flex flex-col justify-stretch py-2 min-h-0 relative">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_310px] xl:grid-cols-[1fr_335px] 2xl:grid-cols-[1fr_360px] gap-3.5 lg:gap-4 items-stretch h-full flex-1 min-h-0">
        
        {/* ============================================================== */}
        {/* LEFT COLUMN: Light Grey Dot-Matrix Signature Card */}
        {/* ============================================================== */}
        <div
          className="rounded-xl sm:rounded-2xl p-7 sm:p-10 lg:p-11 xl:p-12 flex flex-col justify-between shadow-2xl relative overflow-hidden h-full border border-neutral-300/90 bg-[#F1F3F6] text-neutral-950"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(15, 23, 42, 0.24) 1.5px, transparent 1.5px), radial-gradient(circle, rgba(15, 23, 42, 0.09) 1px, transparent 1px)",
            backgroundSize: "96px 96px, 32px 32px",
            backgroundPosition: "0 0, 16px 16px",
          }}
        >
          {/* Top Section: Eyebrow + Headline with Rotating Solutions + CTA Buttons */}
          <div className="relative z-10">
            {/* Clean Eyebrow with Solid Theme Dot (No Pulse) */}
            <div className="flex items-center gap-2.5">
              <span
                className="inline-block rounded-full h-2 w-2 shrink-0"
                style={{ backgroundColor: currentTheme.accentColor }}
              />
              <p className="text-xs sm:text-[12.5px] font-semibold tracking-[0.06em] uppercase font-sans text-neutral-600">
                {heroCard.eyebrow[lang] || content.eyebrow[lang]}
              </p>
            </div>

            {/* Giant Headline: CMS-Managed */}
            <h1 className="text-3xl sm:text-5xl lg:text-[44px] xl:text-[50px] 2xl:text-[54px] font-bold tracking-[-0.04em] leading-[1.12] mt-3.5 sm:mt-4 mb-6 text-neutral-950">
              {heroCard.headlineLead[lang]}{" "}
              <span className="text-neutral-500 font-medium">
                {heroCard.headlineLeadMuted[lang]}
              </span>{" "}
              <br />
              <RotatingSolutionsText
                words={
                  heroCard.rotatingWords[lang].length > 0
                    ? heroCard.rotatingWords[lang]
                    : lang === "id"
                    ? solutionsId
                    : solutionsEn
                }
                effect="slide"
                interval={2800}
                className="text-[#04060A]"
              />
              <br />
              <span className="text-neutral-500 font-medium">
                {heroCard.headlineTailMuted[lang]}
              </span>{" "}
              {heroCard.headlineTailBold[lang]}
            </h1>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              {onOpenEstimator ? (
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => onOpenEstimator()}
                  className="rounded-full px-6"
                >
                  {heroCard.ctaPrimary[lang] || content.ctaPrimary[lang]}
                </Button>
              ) : (
                <Button
                  variant="primary"
                  size="md"
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full px-6"
                >
                  {heroCard.ctaPrimary[lang] || content.ctaPrimary[lang]}
                </Button>
              )}

              <Button variant="expand" size="md" href="#works">
                {heroCard.ctaSecondary[lang] || content.ctaSecondary[lang]}
              </Button>
            </div>
          </div>

          {/* Bottom Section: Narrative + CMS Highlighted Clients + Static Warranty Label */}
          <div className="relative z-10 pt-5 mt-5 border-t border-neutral-300/80 flex flex-col gap-3.5">
            <p className="text-xs sm:text-[13.5px] leading-relaxed max-w-xl font-normal text-neutral-600">
              {heroCard.description[lang]}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              {/* Highlighted Clients (CMS-Managed, Clean Typographic Strip) */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-neutral-700">
                {heroCard.highlightedClients.map((client, idx) => (
                  <React.Fragment key={`${client}-${idx}`}>
                    <span className="font-semibold tracking-tight text-xs sm:text-sm text-neutral-800">
                      {client}
                    </span>
                    {idx < heroCard.highlightedClients.length - 1 && (
                      <span className="text-neutral-300 select-none text-xs">/</span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Garansi Resmi Label (Non-Clickable) */}
              <div className="bg-[#090D17] text-white px-3.5 py-1.5 rounded-xl shadow-md flex items-center gap-2 border border-white/10 select-none">
                <div
                  className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: currentTheme.accentBg,
                    color: currentTheme.accentColor,
                  }}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <div className="flex flex-col text-left">
                  <span
                    className="text-[10px] font-mono tracking-wider uppercase leading-none font-bold"
                    style={{ color: currentTheme.accentColor }}
                  >
                    {heroCard.warrantyLabel}
                  </span>
                  <span className="text-xs font-bold tracking-tight text-white mt-0.5">
                    {heroCard.warrantyTitle}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* ============================================================== */}
        {/* RIGHT COLUMN: Stack of 2 Dark Cards (Top is tall, bottom ~1x1) */}
        {/* ============================================================== */}
        <div className="flex flex-col gap-3.5 lg:gap-4 justify-between h-full min-h-0">
          
          {/* Top Card: Turnkey Sprint & Fast Delivery with Living GradientWave */}
          <div className="relative overflow-hidden rounded-xl sm:rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xl border border-white/10 bg-[#090C15] flex-[1.6] min-h-0 group select-none">
            
            {/* Living WebGL Gradient Wave adaptive to Daytime Accent Palette */}
            <GradientWave
              colors={currentTheme.waveColors}
              shadowPower={4}
              noiseSpeed={0.00004}
              deform={{ incline: 0.5, noiseAmp: 300, noiseFlow: 5, noiseSpeed: 12 }}
              className="opacity-95 pointer-events-none"
            />
            
            {/* Ambient Dark Gradient Vignette for crisp text contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#04060A]/85 via-transparent to-transparent pointer-events-none z-0" />

            <div className="relative z-10">
              <span className="text-[var(--theme-accent)] font-mono text-[10.5px] sm:text-[11px] font-bold tracking-widest uppercase inline-block">
                {lang === "id" ? "PENGERJAAN KILAT" : "RAPID DELIVERY"}
              </span>
              <h2 className="text-2xl sm:text-[26px] font-bold text-white tracking-[-0.03em] mt-1 leading-[1.15]">
                {lang === "id" ? "Rilis Siap Pakai dalam 3-5 Hari" : "Production Ready in 3-5 Days"}
              </h2>
              <p className="text-neutral-300/85 text-xs sm:text-[12.5px] mt-2 leading-relaxed max-w-[260px] font-normal">
                {lang === "id"
                  ? "Dari wireframe hingga deployment live. Source code 100% hak milik Anda dengan arsitektur modern."
                  : "From concept to live production. 100% full source-code ownership with modern scalable tech."}
              </p>
            </div>

            <div className="relative z-10 mt-3 pt-2 border-t border-white/10">
              {onOpenEstimator ? (
                <Button
                  variant="glass"
                  size="sm"
                  onClick={() => onOpenEstimator()}
                  className="w-full justify-between"
                >
                  <span>{lang === "id" ? "Hitung Estimasi Proyek" : "Calculate Estimate"}</span>
                  <span className="text-[var(--theme-accent)] font-bold">→</span>
                </Button>
              ) : (
                <Button
                  variant="translucent"
                  size="sm"
                  href="#pricing"
                  className="w-full justify-between"
                >
                  {lang === "id" ? "Cek Paket & Biaya" : "View Packages & Pricing"}
                </Button>
              )}
            </div>
          </div>

          {/* Bottom Card: The Team Photo Card (Slimmer, tighter caption notch) */}
          <Link
            href="#about"
            className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-[#121622] p-1 flex flex-col justify-between shadow-2xl flex-1 min-h-[175px] sm:min-h-[190px] group transition-all duration-300 hover:border-[var(--theme-accent)]/50 select-none cursor-pointer"
          >
            {/* Top Photo Container - takes full dynamic height */}
            <div className="relative w-full flex-1 min-h-[135px] rounded-[14px] overflow-hidden bg-neutral-900">
              <Image
                src={teamImg}
                alt="The Team - Gemilang"
                fill
                sizes="(max-width: 768px) 360px, 360px"
                loading="lazy"
                decoding="async"
                className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                unoptimized={!teamImg.startsWith("/") && !teamImg.includes("framerusercontent.com") && !teamImg.includes("images.unsplash.com")}
              />

              {/* Dark subtle vignette over photo */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

              {/* Center/Bottom Overlay: Clean Name & Role */}
              <div className="absolute inset-0 flex flex-col items-center justify-end pb-2.5 text-center pointer-events-none px-2">
                <span className="text-lg sm:text-[21px] font-black tracking-tight text-white leading-none">
                  THE TEAM
                </span>
                <span className="text-[9.5px] text-neutral-300 tracking-tight mt-1 font-medium truncate max-w-full">
                  {teamCaption}
                </span>
              </div>
            </div>

            {/* Bottom Caption - Slim compact notch */}
            <div className="px-2.5 py-1.5 flex items-center justify-between text-neutral-400 text-xs">
              <span className="text-[11px] text-white font-medium">Gemilang Studio</span>
              <span className="text-[10.5px] text-[var(--theme-accent)] font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                {lang === "id" ? "Tentang Kami →" : "About Us →"}
              </span>
            </div>
          </Link>

        </div>

      </div>
    </section>
  );
}
