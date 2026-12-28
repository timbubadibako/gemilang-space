"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { LayoutGrid, Columns, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactSection } from "@/components/sections/ContactSection";
import { navItems, siteSettings } from "@/data/site-content";
import { WORKS_DATA } from "@/data/works-data";
import { useCMS } from "@/lib/cms-context";

export default function WorksPage() {
  const { cms } = useCMS();
  const [lang, setLang] = useState<"id" | "en">(cms.meta.defaultLanguage);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [cols, setCols] = useState<2 | 3>(2);
  const gridRef = useRef<HTMLDivElement>(null);
  const whatsappNumber = cms.meta.whatsappNumber || siteSettings.whatsappNumber;

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(WORKS_DATA.map((w) => w.category)))],
    []
  );

  const filtered = useMemo(
    () =>
      activeCategory === "all"
        ? WORKS_DATA
        : WORKS_DATA.filter((w) => w.category === activeCategory),
    [activeCategory]
  );

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".work-card-anim",
        { y: 24, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: "power3.out",
          overwrite: true,
        }
      );
    }, el);
    return () => ctx.revert();
  }, [activeCategory, cols]);

  return (
    <div className="min-h-screen bg-white text-neutral-950 selection:bg-[var(--theme-accent)] selection:text-[var(--theme-accent-text)] flex flex-col font-sans">
      <Navbar
        navItems={navItems}
        currentLang={lang}
        onLangChange={setLang}
        whatsappNumber={whatsappNumber}
        theme="light"
      />

      <main className="w-full flex-1">
        {/* 1. CLEAN CENTERED WHITE HEADER */}
        <section className="w-full pt-14 sm:pt-20 pb-10 bg-white">
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-[11px] font-mono font-bold uppercase tracking-widest text-neutral-700 mb-4">
                {lang === "id" ? "KARYA & SHOWCASE" : "WORKS & SHOWCASE"}
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.04em] leading-[1.08] text-neutral-950">
                {lang === "id"
                  ? "Sistem nyata yang beneran kepakai."
                  : "Real systems shipped in production."}
              </h1>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mt-4 max-w-xl mx-auto">
                {lang === "id"
                  ? "Semua proyek di bawah ini dibangun bareng pemilik bisnis dan dipakai untuk operasional harian mereka."
                  : "Every project below was built with real business owners and runs in daily operations."}
              </p>
            </div>

            {/* Centered Filter Pills + 2-Col / 3-Col Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
              <div className="flex flex-wrap items-center justify-center gap-2">
                {categories.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? "bg-[var(--theme-accent)] text-[var(--theme-accent-text)] shadow-xs"
                          : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200/80"
                      }`}
                    >
                      {cat === "all" ? (lang === "id" ? "Semua" : "All") : cat}
                    </button>
                  );
                })}
              </div>

              <div className="hidden md:inline-flex items-center gap-1 p-1 rounded-full bg-neutral-100 border border-neutral-200">
                <button
                  type="button"
                  onClick={() => setCols(2)}
                  className={`p-2 rounded-full transition cursor-pointer ${
                    cols === 2
                      ? "bg-white text-neutral-950 shadow-xs"
                      : "text-neutral-500 hover:text-neutral-900"
                  }`}
                  aria-label="2 columns"
                >
                  <Columns className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setCols(3)}
                  className={`p-2 rounded-full transition cursor-pointer ${
                    cols === 3
                      ? "bg-white text-neutral-950 shadow-xs"
                      : "text-neutral-500 hover:text-neutral-900"
                  }`}
                  aria-label="3 columns"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. AIRY WHITE GALLERY GRID WITH GSAP STAGGER */}
        <section className="w-full pt-4 pb-20 sm:pb-28 bg-white text-neutral-950">
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-8">
            <div
              ref={gridRef}
              className={`grid grid-cols-1 gap-6 lg:gap-7 ${
                cols === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"
              }`}
            >
              {filtered.map((item) => (
                <article
                  key={item.slug}
                  className="work-card-anim group rounded-3xl bg-white border border-neutral-200/90 overflow-hidden flex flex-col transition-colors duration-300 hover:border-[var(--theme-accent)] hover:shadow-lg"
                >
                  <Link href={`/works/${item.slug}`} className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 block">
                    <Image
                      src={item.imageUrl}
                      alt={item.title[lang]}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-neutral-950/0 group-hover:bg-neutral-950/20 transition-colors duration-300" />
                    <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md text-neutral-950 text-xs font-bold shadow-md opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <span>{lang === "id" ? "Lihat Studi Kasus" : "View Case Study"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="inline-flex px-2.5 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-800 text-[10px] font-mono font-bold uppercase tracking-wider">
                          {item.client}
                        </span>
                        <span className="text-[11px] font-mono text-neutral-500">
                          {item.category}
                        </span>
                      </div>
                      <Link href={`/works/${item.slug}`} className="block">
                        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-neutral-950 leading-snug hover:text-neutral-700 transition-colors">
                          {item.title[lang]}
                        </h2>
                      </Link>
                    </div>
                    <div className="pt-3.5 border-t border-neutral-200/80 flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-neutral-600">
                        ✓ {item.impact[lang]}
                      </span>
                      <Link
                        href={`/works/${item.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-neutral-950 hover:underline underline-offset-4 shrink-0"
                      >
                        <span>{lang === "id" ? "Detail" : "Details"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ContactSection lang={lang} whatsappNumber={whatsappNumber} />
      </main>

      <Footer lang={lang} />
    </div>
  );
}
