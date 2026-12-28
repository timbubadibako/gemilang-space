"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { GradientWave } from "@/components/ui/gradient-wave";

interface CallToActionSectionProps {
  lang: "id" | "en";
  whatsappNumber: string;
}

export function CallToActionSection({
  lang,
  whatsappNumber,
}: CallToActionSectionProps) {
  const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    lang === "id"
      ? "Halo Gemilang, saya mau ngobrol soal rencana sistem digital untuk bisnis saya."
      : "Hello Gemilang, I'd like to chat about building a digital system for my business."
  )}`;

  return (
    <section className="relative w-full overflow-hidden py-24 sm:py-32 text-white bg-[#04060A] border-t border-white/10">
      <GradientWave isPlaying className="opacity-85" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#04060A]/60 via-[#04060A]/35 to-[#04060A] pointer-events-none" />

      <div className="relative z-10 w-full max-w-[960px] mx-auto px-5 sm:px-7 lg:px-8 text-center flex flex-col items-center">
        <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-white/75 mb-4">
          {lang === "id" ? "YOUR TECH FRIEND" : "YOUR TECH FRIEND"}
        </p>
        <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.04em] leading-[1.08] text-white">
          {lang === "id"
            ? "Siap bikin sistem yang beneran beres, bukan janji manis."
            : "Ready to ship software that actually works."}
        </h2>
        <p className="text-sm sm:text-base text-white/80 max-w-xl mt-5 leading-relaxed">
          {lang === "id"
            ? "Dari website cepat Rp 1.5 Jt, kasir POS, sampai partner IT bulanan. Ceritain aja rencanamu hari ini."
            : "From fast websites to retail POS and monthly tech squads. Drop us a message today."}
        </p>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2.5 px-7 h-12 rounded-full bg-[var(--theme-accent)] text-[var(--theme-accent-text)] hover:brightness-105 text-sm font-bold transition shadow-lg cursor-pointer"
        >
          <span>{lang === "id" ? "Ngobrol di WhatsApp" : "Chat on WhatsApp"}</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}
