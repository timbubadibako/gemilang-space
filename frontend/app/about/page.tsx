"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactSection } from "@/components/sections/ContactSection";
import { EclipseLogoAnim } from "@/components/ui/EclipseLogoAnim";
import { Button } from "@/components/ui/button";
import { navItems, siteSettings } from "@/data/site-content";
import { useCMS } from "@/lib/cms-context";
import { useDaytimeTheme } from "@/lib/daytime-context";

export default function AboutPage() {
  const { cms } = useCMS();
  const { currentTheme } = useDaytimeTheme();
  const [lang, setLang] = useState<"id" | "en">(cms.meta.defaultLanguage);
  const whatsappNumber = cms.meta.whatsappNumber || siteSettings.whatsappNumber;

  const stats = [
    {
      num: cms.bentoStats?.projectsCount || "12+ Proyek",
      label: {
        id: "Sistem digital & aplikasi aktif dipakai klien sehari-hari",
        en: "Digital systems & apps running in daily production",
      },
    },
    {
      num: cms.bentoStats?.companiesCount || "8+ Mitra",
      label: {
        id: "Pemilik usaha & tim bisnis yang jalan bareng kami",
        en: "Business owners & teams building alongside us",
      },
    },
    {
      num: "100%",
      label: {
        id: "Source code & database penuh milikmu, tanpa kunci vendor",
        en: "Full source code & database ownership, zero lock-in",
      },
    },
    {
      num: "30 Hari",
      label: {
        id: "Garansi resmi bug-free setelah serah terima & live deploy",
        en: "Official bug-free warranty after handover & live deploy",
      },
    },
  ];

  const pillars = [
    {
      num: "01",
      title: lang === "id" ? "Enak Diajak Ngobrol" : "Easy to Talk To",
      desc: {
        id: "Nggak ada istilah teknis yang bikin pusing. Kamu ceritain masalah bisnisnya, kami bantu terjemahkan jadi solusi yang simpel.",
        en: "No confusing tech jargon. Tell us your business problem and we translate it into a clear, practical solution.",
      },
    },
    {
      num: "02",
      title: lang === "id" ? "Langsung ke Engineer" : "Direct to Engineers",
      desc: {
        id: "Kamu diskusi langsung sama orang yang nulis kodenya — bukan lewat perantara. Lebih cepat nyambung, minim miskom.",
        en: "Talk directly with the engineers building your product — no agency middlemen, faster clarity.",
      },
    },
    {
      num: "03",
      title: lang === "id" ? "Fondasi Rapi & Awet" : "Built to Last",
      desc: {
        id: "Dibangun pakai stack modern (Next.js, Supabase, Flutter) yang cepat, aman, dan gampang dikembangkan saat bisnismu makin besar.",
        en: "Engineered on modern foundations (Next.js, Supabase, Flutter) that stay fast, secure, and easy to scale.",
      },
    },
    {
      num: "04",
      title: lang === "id" ? "Transparan dari Awal" : "Transparent From Day One",
      desc: {
        id: "Biaya, jadwal, dan progres mingguan selalu terbuka. Nggak ada biaya kejutan di tengah jalan.",
        en: "Clear pricing, honest timelines, and weekly progress updates — zero surprise bills.",
      },
    },
  ];

  return (
    <div className="min-h-screen bg-[#04060A] text-white selection:bg-[var(--theme-accent)] selection:text-[var(--theme-accent-text)] flex flex-col font-sans">
      <Navbar
        navItems={navItems}
        currentLang={lang}
        onLangChange={setLang}
        whatsappNumber={whatsappNumber}
        theme="dark"
      />

      <main className="w-full flex-1">
        {/* 1. HERO CARD (Matching Root Light Grey Dot-Matrix System) */}
        <section className="w-full pt-4 pb-12 sm:pb-16">
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-8">
            <div
              className="rounded-2xl p-8 sm:p-12 lg:p-14 border border-neutral-300/90 bg-[#F1F3F6] text-neutral-950 shadow-2xl"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(15, 23, 42, 0.24) 1.5px, transparent 1.5px), radial-gradient(circle, rgba(15, 23, 42, 0.09) 1px, transparent 1px)",
                backgroundSize: "96px 96px, 32px 32px",
                backgroundPosition: "0 0, 16px 16px",
              }}
            >
              <div className="max-w-3xl">
                <div className="flex items-center gap-2.5 mb-5">
                  <span
                    className="inline-block rounded-full h-2 w-2 shrink-0"
                    style={{ backgroundColor: currentTheme.accentColor }}
                  />
                  <span className="text-xs font-mono font-semibold uppercase tracking-[0.12em] text-neutral-600">
                    {lang === "id" ? "TENTANG GEMILANG · YOUR TECH FRIEND" : "ABOUT GEMILANG · YOUR TECH FRIEND"}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.04em] leading-[1.1] text-neutral-950">
                  {lang === "id" ? (
                    <>
                      Partner teknologi yang{" "}
                      <span className="text-neutral-500 font-medium">
                        beneran ngerti
                      </span>{" "}
                      ritme bisnismu.
                    </>
                  ) : (
                    <>
                      The tech friend who{" "}
                      <span className="text-neutral-500 font-medium">
                        actually gets
                      </span>{" "}
                      how your business runs.
                    </>
                  )}
                </h1>

                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mt-6 max-w-2xl">
                  {lang === "id"
                    ? "Gemilang lahir dari keresahan sederhana: banyak pemilik bisnis yang butuh sistem digital bagus, tapi sering terhambat bahasa teknis yang rumit atau biaya agensi yang nggak masuk akal. Kami hadir buat jadi teman ngobrol sekaligus tim teknis yang beresin semuanya."
                    : "Gemilang started from a simple observation: business owners need great software, yet often get stuck behind tech jargon or bloated agency fees. We exist to be the tech friend and engineering squad that ships it cleanly."}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button
                    variant="primary"
                    size="md"
                    href="#contact"
                    className="rounded-full px-6"
                  >
                    {lang === "id" ? "Ngobrol Bareng Kami" : "Chat With Us"}
                  </Button>
                  <Button variant="expand" size="md" href="/works">
                    {lang === "id" ? "Lihat Karya Kami" : "See Our Work"}
                  </Button>
                </div>
              </div>

              {/* 4 Stats Row inside Hero Card */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-12 pt-8 border-t border-neutral-300/80">
                {stats.map((stat, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 tabular-nums font-mono">
                      {stat.num}
                    </div>
                    <div className="text-xs text-neutral-600 leading-relaxed">
                      {stat.label[lang]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. ECLIPSE PHILOSOPHY SECTION + WEBGL2 GLASS REVEAL */}
        <section className="w-full py-16 sm:py-24 border-t border-white/10 bg-[#04060A]">
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <EclipseLogoAnim
                  color={currentTheme.accentColor}
                  className="w-full aspect-square max-w-[420px] mx-auto"
                />
              </div>

              <div className="lg:col-span-7 space-y-6">
                <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[var(--theme-accent)]">
                  {lang === "id" ? "FILOSOFI LOGO · THE ECLIPSE" : "BRAND PHILOSOPHY · THE ECLIPSE"}
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.035em] leading-[1.12] text-white">
                  {lang === "id" ? (
                    <>
                      Light was meant to shine.{" "}
                      <span className="text-[var(--theme-accent)]">
                        Even in an eclipse.
                      </span>
                    </>
                  ) : (
                    <>
                      Light was meant to shine.{" "}
                      <span className="text-[var(--theme-accent)]">
                        Even in an eclipse.
                      </span>
                    </>
                  )}
                </h2>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
                  {lang === "id"
                    ? "Bentuk logo Gemilang terinspirasi dari gerhana: lingkaran besar adalah matahari, dan lingkaran kecil adalah bulan yang melintas. Sekalipun tertutupi sejenak, cahaya tak boleh berhenti — garis horizontal yang membelah bulan melambangkan cahaya teknologi yang tetap menembus dan sampai ke semua orang."
                    : "The Gemilang mark is inspired by an eclipse: the outer circle is the sun, and the inner circle is the passing moon. Even when briefly shadowed, light never stops — the horizontal slice cuts through so technology reaches everyone."}
                </p>
                <div className="pt-2">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--theme-accent)] hover:underline underline-offset-4"
                  >
                    <span>
                      {lang === "id" ? "Mulai diskusi proyekmu" : "Start your project conversation"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. HOW WE WORK (Fluid Asymmetric Editorial List — Zero Boxy Cards) */}
        <section className="w-full py-20 sm:py-28 bg-[#F5F6F8] text-neutral-950 border-t border-neutral-200/80">
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-neutral-500 mb-3">
                  {lang === "id" ? "CARA KAMI KERJA" : "HOW WE WORK"}
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.04em] leading-[1.1] text-neutral-950">
                  {lang === "id"
                    ? "Simpel, jujur, dan fokus ke hasil yang kepakai."
                    : "Simple, honest, and focused on what ships."}
                </h2>
                <p className="text-sm text-neutral-600 leading-relaxed mt-4 max-w-sm">
                  {lang === "id"
                    ? "Tanpa proses berbelit. Empat hal sederhana yang selalu kami pegang di setiap proyek."
                    : "No bloated process. Four simple principles we stick to on every single build."}
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-neutral-300/70 border-t border-b border-neutral-300/70">
                {pillars.map((item) => (
                  <div
                    key={item.num}
                    className="group py-7 sm:py-9 grid grid-cols-1 sm:grid-cols-[88px_1fr] gap-3 sm:gap-6 items-baseline transition-colors"
                  >
                    <span
                      className="text-2xl sm:text-3xl font-mono font-bold tracking-tight tabular-nums transition-transform duration-300 group-hover:translate-x-1"
                      style={{ color: currentTheme.accentColor }}
                    >
                      {item.num}
                    </span>
                    <div className="space-y-2">
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-950">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed max-w-2xl">
                        {item.desc[lang]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ContactSection lang={lang} whatsappNumber={whatsappNumber} />
      </main>

      <Footer lang={lang} />
    </div>
  );
}
