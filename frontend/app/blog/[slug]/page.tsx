"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Sun, Moon } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CallToActionSection } from "@/components/sections/CallToActionSection";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { blogPosts, getLocalizedText } from "@/data/blog-posts";
import { navItems, siteSettings } from "@/data/site-content";
import { useCMS } from "@/lib/cms-context";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export default function BlogPostDetailPage({ params }: BlogPostPageProps) {
  const resolvedParams = use(params);
  const { cms } = useCMS();
  const [lang, setLang] = useState<"id" | "en">(cms.meta.defaultLanguage);
  const [readMode, setReadMode] = useState<"dark" | "light">("dark");

  const allPosts = cms.blogPosts && cms.blogPosts.length > 0 ? cms.blogPosts : blogPosts;
  const post =
    allPosts.find((p) => p.slug === resolvedParams.slug) || allPosts[0];

  const relatedPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const title = getLocalizedText(post.title, lang);
  const category = getLocalizedText(post.category, lang);
  const readTime = getLocalizedText(post.readTime, lang);
  const excerpt = getLocalizedText(post.excerpt, lang);
  const isLightRead = readMode === "light";

  return (
    <div
      className={`min-h-screen selection:bg-[var(--theme-accent)] selection:text-[var(--theme-accent-text)] flex flex-col transition-colors duration-300 ${
        isLightRead ? "bg-[#FAF8F4] text-[#1C1917]" : "bg-[#04060A] text-white"
      }`}
    >
      {/* Navbar */}
      <Navbar
        navItems={navItems}
        currentLang={lang}
        onLangChange={setLang}
        whatsappNumber={cms.meta.whatsappNumber || siteSettings.whatsappNumber}
        theme={isLightRead ? "light" : "dark"}
      />

      {/* Main Article Content */}
      <main className="w-full flex-1 pt-10 sm:pt-14 lg:pt-16 pb-20">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-8">
          
          {/* Back to Blog Breadcrumb + Reading Mode Switcher (Only on Article Read View) */}
          <div className="mb-8 sm:mb-12 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/blog"
              className={`inline-flex items-center gap-2 text-xs font-mono transition-colors ${
                isLightRead
                  ? "text-neutral-500 hover:text-neutral-950"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === "id" ? "Kembali ke Semua Artikel" : "Back to all articles"}</span>
            </Link>

            <button
              type="button"
              onClick={() => setReadMode(isLightRead ? "dark" : "light")}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                isLightRead
                  ? "bg-[#EFECE5] border-neutral-300/80 text-neutral-800 hover:bg-[#E7E3DA]"
                  : "bg-white/5 border-white/15 text-neutral-200 hover:bg-white/10"
              }`}
            >
              {isLightRead ? (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>{lang === "id" ? "Mode Baca Gelap" : "Dark Reading"}</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-[var(--theme-accent)]" />
                  <span>{lang === "id" ? "Mode Baca Terang" : "Light Reading"}</span>
                </>
              )}
            </button>
          </div>

          {/* Article Header (max-w-[880px] centered) */}
          <div className="max-w-[840px] mx-auto mb-12 sm:mb-16">
            <div className="flex items-center gap-3 mb-5">
              <span
                className={`text-[11px] font-mono uppercase border px-3 py-1 rounded-full font-semibold ${
                  isLightRead
                    ? "bg-[#EFECE5] border-neutral-300/80 text-neutral-800"
                    : "bg-white/[0.08] border-white/10 text-neutral-200"
                }`}
              >
                {category}
              </span>
              <span className={isLightRead ? "text-neutral-400" : "text-neutral-500"}>•</span>
              <div
                className={`flex items-center gap-1.5 text-xs font-mono ${
                  isLightRead ? "text-neutral-600" : "text-neutral-400"
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{readTime}</span>
              </div>
            </div>

            <h1
              className={`text-3xl sm:text-4xl lg:text-[50px] font-bold tracking-tight leading-[1.15] mb-6 ${
                isLightRead ? "text-[#1C1917]" : "text-white"
              }`}
            >
              {title}
            </h1>

            <p
              className={`text-base sm:text-lg leading-relaxed font-normal mb-8 ${
                isLightRead ? "text-[#57534E]" : "text-neutral-300"
              }`}
            >
              {excerpt}
            </p>

            {/* Author Attribution Card */}
            <div
              className={`flex items-center justify-between py-5 border-y ${
                isLightRead ? "border-neutral-200/90" : "border-white/10"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[var(--theme-accent)] flex items-center justify-center font-bold text-[var(--theme-accent-text)] text-sm shadow-sm">
                  RG
                </div>
                <div>
                  <div
                    className={`text-sm font-semibold ${
                      isLightRead ? "text-[#1C1917]" : "text-white"
                    }`}
                  >
                    {post.author.name}
                  </div>
                  <div
                    className={`text-xs ${
                      isLightRead ? "text-[#57534E]" : "text-neutral-400"
                    }`}
                  >
                    {post.author.role}
                  </div>
                </div>
              </div>

              <div
                className={`text-xs font-mono ${
                  isLightRead ? "text-[#57534E]" : "text-neutral-400"
                }`}
              >
                {post.date}
              </div>
            </div>
          </div>

          {/* Article Editorial Body */}
          <article
            className={`max-w-[760px] mx-auto leading-relaxed text-base sm:text-[17px] space-y-8 font-normal ${
              isLightRead ? "text-[#292524]" : "text-neutral-300"
            }`}
          >
            
            {/* Introduction Lead */}
            {post.content ? (
              <>
                <p
                  className={`text-lg sm:text-xl font-medium leading-relaxed ${
                    isLightRead ? "text-[#1C1917]" : "text-white"
                  }`}
                >
                  {post.content.introduction}
                </p>

                {/* Sections */}
                {post.content.sections.map((sec, idx) => (
                  <div key={idx} className="space-y-3 pt-4">
                    <h2
                      className={`text-2xl sm:text-[26px] font-bold tracking-tight ${
                        isLightRead ? "text-[#1C1917]" : "text-white"
                      }`}
                    >
                      {sec.heading}
                    </h2>
                    <p
                      className={`leading-relaxed ${
                        isLightRead ? "text-[#44403C]" : "text-neutral-300"
                      }`}
                    >
                      {sec.body}
                    </p>
                  </div>
                ))}

                {/* Pull Quote */}
                {post.content.quote && (
                  <blockquote
                    className={`my-10 p-6 sm:p-8 rounded-2xl border-l-4 border-[var(--theme-accent)] text-lg sm:text-xl font-serif italic ${
                      isLightRead
                        ? "bg-[#F2EFE9] text-[#1C1917]"
                        : "bg-[#0C1019] text-white"
                    }`}
                  >
                    &ldquo;{post.content.quote}&rdquo;
                  </blockquote>
                )}

                {/* Conclusion */}
                <div
                  className={`space-y-3 pt-4 border-t ${
                    isLightRead ? "border-neutral-200/90" : "border-white/10"
                  }`}
                >
                  <h3
                    className={`text-xl font-bold tracking-tight ${
                      isLightRead ? "text-[#1C1917]" : "text-white"
                    }`}
                  >
                    {lang === "id" ? "Kesimpulan Akhir" : "Final Thoughts"}
                  </h3>
                  <p
                    className={`leading-relaxed ${
                      isLightRead ? "text-[#44403C]" : "text-neutral-300"
                    }`}
                  >
                    {post.content.conclusion}
                  </p>
                </div>
              </>
            ) : (
              <p className={`text-base ${isLightRead ? "text-[#57534E]" : "text-neutral-400"}`}>
                Full essay content is being curated. Stay tuned for upcoming editions of this piece.
              </p>
            )}

          </article>

          {/* Related Articles Section (Reusable ArticleCard in Card Grid Variant) */}
          <div
            className={`max-w-[840px] mx-auto mt-20 pt-12 border-t ${
              isLightRead ? "border-neutral-200/90" : "border-white/10"
            }`}
          >
            <h3
              className={`text-xl font-bold mb-6 tracking-tight ${
                isLightRead ? "text-[#1C1917]" : "text-white"
              }`}
            >
              {lang === "id" ? "Artikel Terkait Lainnya" : "Read Next"}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedPosts.map((rel) => (
                <ArticleCard
                  key={rel.slug}
                  post={rel}
                  lang={lang}
                  variant="card"
                  surface={isLightRead ? "light" : "dark"}
                />
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* Aurora Call To Action Banner */}
      <CallToActionSection lang={lang} whatsappNumber={siteSettings.whatsappNumber} />

      {/* Footer */}
      <Footer lang={lang} />
    </div>
  );
}
