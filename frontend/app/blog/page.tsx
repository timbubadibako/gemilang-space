"use client";

import React, { useMemo, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CallToActionSection } from "@/components/sections/CallToActionSection";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { blogPosts, getLocalizedText } from "@/data/blog-posts";
import { navItems, siteSettings } from "@/data/site-content";
import { useCMS } from "@/lib/cms-context";

export default function BlogArchivePage() {
  const { cms } = useCMS();
  const [lang, setLang] = useState<"id" | "en">(cms.meta.defaultLanguage);
  const [activeCategory, setActiveCategory] = useState("all");
  const whatsappNumber = cms.meta.whatsappNumber || siteSettings.whatsappNumber;

  const allPosts = cms.blogPosts && cms.blogPosts.length > 0 ? cms.blogPosts : blogPosts;

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(allPosts.map((p) => getLocalizedText(p.category, lang)).filter(Boolean))
    );
    return ["all", ...unique];
  }, [allPosts, lang]);

  const filteredPosts =
    activeCategory === "all"
      ? allPosts
      : allPosts.filter((p) => getLocalizedText(p.category, lang) === activeCategory);

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-[var(--theme-accent)] selection:text-[var(--theme-accent-text)] flex flex-col font-sans">
      <Navbar
        navItems={navItems}
        currentLang={lang}
        onLangChange={setLang}
        whatsappNumber={whatsappNumber}
        theme="light"
      />

      <main className="w-full flex-1 pt-12 sm:pt-16 lg:pt-20 pb-20">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-8">
          {/* Header */}
          <div className="max-w-[740px] mb-10 sm:mb-14">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-neutral-500 mb-3">
              {lang === "id" ? "CATATAN & CERITA" : "NOTES & STORIES"}
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.04em] text-neutral-950 leading-[1.1]">
              {lang === "id"
                ? "Catatan dari balik layar."
                : "Notes from behind the build."}
            </h1>

            <p className="text-sm sm:text-base text-neutral-600 mt-4 leading-relaxed max-w-2xl">
              {lang === "id"
                ? "Cerita praktis soal bikin website cepat, sistem kasir toko, otomasi WhatsApp, sampai tips teknis biar bisnismu makin lancar."
                : "Practical stories on building fast websites, retail POS systems, WhatsApp automation, and everyday tech tips."}
            </p>
          </div>

          {/* Dynamic Category Filter Pills (Derived from CMS Articles) */}
          <div className="flex flex-wrap gap-2 mb-10 sm:mb-12 pb-6 border-b border-neutral-200">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[var(--theme-accent)] text-[var(--theme-accent-text)] border-transparent shadow-xs"
                      : "bg-neutral-100 text-neutral-700 border-neutral-200/80 hover:bg-neutral-200/70 hover:text-neutral-950"
                  }`}
                >
                  {cat === "all" ? (lang === "id" ? "Semua" : "All") : cat}
                </button>
              );
            })}
          </div>

          {/* Articles Feed */}
          <div className="border-t border-neutral-200">
            {filteredPosts.map((post, idx) => (
              <ArticleCard
                key={post.slug || idx}
                post={post}
                lang={lang}
                index={idx}
                surface="light"
              />
            ))}
          </div>
        </div>
      </main>

      <CallToActionSection lang={lang} whatsappNumber={whatsappNumber} />
      <Footer lang={lang} />
    </div>
  );
}
