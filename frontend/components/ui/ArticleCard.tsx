"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { BlogPost, getLocalizedText } from "@/data/blog-posts";

export interface ArticleCardProps {
  post: BlogPost;
  index?: number;
  lang?: "id" | "en";
  variant?: "row" | "card";
  surface?: "dark" | "light";
  className?: string;
}

export function ArticleCard({
  post,
  index,
  lang = "id",
  variant = "row",
  surface = "dark",
  className = "",
}: ArticleCardProps) {
  const title = getLocalizedText(post.title, lang);
  const category = getLocalizedText(post.category, lang);
  const readTime = getLocalizedText(post.readTime, lang);
  const excerpt = getLocalizedText(post.excerpt, lang);
  const formattedIndex = index !== undefined ? String(index + 1).padStart(2, "0") : null;

  // 1. Row Variant: Minimalist Editorial List (Homepage & Blog Archive)
  if (variant === "row") {
    const isLight = surface === "light";

    return (
      <article
        className={`relative group border-b transition-colors duration-300 ${
          isLight
            ? "border-neutral-200 hover:border-neutral-400"
            : "border-[#23242B] hover:border-white/30"
        } ${className}`}
      >
        <Link
          href={`/blog/${post.slug}`}
          className="py-8 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 px-2 sm:px-4 transition-colors block"
        >
          {/* Index & Category */}
          <div className="flex md:flex-col items-center md:items-start gap-3 w-40 shrink-0">
            {formattedIndex && (
              <span
                className={`font-mono text-xs font-bold transition-colors ${
                  isLight
                    ? "text-neutral-400 group-hover:text-neutral-950"
                    : "text-neutral-400 group-hover:text-[var(--theme-accent)]"
                }`}
              >
                {formattedIndex}
              </span>
            )}
            <span
              className={`font-mono text-xs font-semibold tracking-[0.08em] uppercase transition-colors ${
                isLight
                  ? "text-neutral-500 group-hover:text-neutral-950"
                  : "text-[#8B909D] group-hover:text-white"
              }`}
            >
              {category}
            </span>
          </div>

          {/* Main Info */}
          <div className="flex-1 min-w-0 pr-4">
            <div
              className={`flex items-center gap-2 text-xs mb-2 font-mono ${
                isLight ? "text-neutral-500" : "text-[#8B909D]"
              }`}
            >
              <Clock className={`w-3.5 h-3.5 ${isLight ? "text-neutral-400" : "text-neutral-500"}`} />
              <span>{readTime}</span>
              <span>•</span>
              <span>{post.date}</span>
            </div>

            {/* Title with smooth slide transition */}
            <h3
              className={`text-xl sm:text-2xl font-bold tracking-tight transition-all duration-300 group-hover:translate-x-1 ${
                isLight
                  ? "text-neutral-950 group-hover:text-neutral-700"
                  : "text-white group-hover:text-[var(--theme-accent)]"
              }`}
            >
              {title}
            </h3>

            {/* Excerpt */}
            {excerpt && (
              <p
                className={`text-xs sm:text-sm mt-2 font-normal line-clamp-2 leading-relaxed max-w-3xl ${
                  isLight ? "text-neutral-600" : "text-neutral-400"
                }`}
              >
                {excerpt}
              </p>
            )}

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mt-3">
                {post.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className={`text-[10px] font-mono tracking-wider border px-2.5 py-0.5 rounded-full ${
                      isLight
                        ? "text-neutral-600 bg-neutral-100 border-neutral-200/80"
                        : "text-neutral-400 bg-white/[0.04] border-white/10"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Read CTA with arrow */}
          <div className="shrink-0 flex items-center justify-end md:justify-center">
            <div
              className={`w-10 h-10 rounded-full border flex items-center justify-center group-hover:bg-[var(--theme-accent)] group-hover:text-[var(--theme-accent-text)] group-hover:border-[var(--theme-accent)] transition-all duration-300 group-hover:scale-110 shadow-sm ${
                isLight
                  ? "bg-neutral-100 border-neutral-200 text-neutral-800"
                  : "bg-white/[0.04] border-white/10 text-white"
              }`}
            >
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </div>
          </div>
        </Link>
      </article>
    );
  }

  // 2. Card Variant: Modern Grid Card (Related Posts & Multi-column layouts)
  const isLight = surface === "light";

  return (
    <article
      className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 flex flex-col justify-between group ${
        isLight
          ? "bg-[#F4F1EA] border-neutral-200/90 hover:border-neutral-400/70 shadow-sm"
          : "bg-[#0C1019] border-white/10 hover:border-[var(--theme-accent)]/50 shadow-lg"
      } ${className}`}
    >
      <Link href={`/blog/${post.slug}`} className="flex flex-col h-full justify-between">
        <div>
          {/* Top Row: Category & Read Time */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <span
              className={`text-[10.5px] font-mono uppercase border px-2.5 py-0.5 rounded-full font-medium ${
                isLight
                  ? "bg-white/80 border-neutral-200 text-neutral-700"
                  : "bg-white/[0.06] border-white/10 text-neutral-300"
              }`}
            >
              {category}
            </span>
            <div
              className={`flex items-center gap-1 text-[11px] font-mono ${
                isLight ? "text-neutral-500" : "text-neutral-400"
              }`}
            >
              <Clock className="w-3 h-3" />
              <span>{readTime}</span>
            </div>
          </div>

          {/* Title */}
          <h4
            className={`text-base sm:text-lg font-bold transition-colors line-clamp-2 leading-snug ${
              isLight
                ? "text-neutral-900 group-hover:text-neutral-700"
                : "text-white group-hover:text-[var(--theme-accent)]"
            }`}
          >
            {title}
          </h4>

          {/* Excerpt */}
          {excerpt && (
            <p
              className={`text-xs sm:text-[13px] mt-2.5 line-clamp-2 leading-relaxed font-normal ${
                isLight ? "text-neutral-600" : "text-neutral-400"
              }`}
            >
              {excerpt}
            </p>
          )}

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {post.tags.slice(0, 2).map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className={`text-[9.5px] font-mono px-2 py-0.5 rounded-full ${
                    isLight
                      ? "text-neutral-600 bg-neutral-200/70"
                      : "text-neutral-400 bg-white/[0.03]"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer Link */}
        <div
          className={`flex items-center justify-between pt-5 mt-4 border-t text-xs transition-colors ${
            isLight
              ? "border-neutral-200/80 text-neutral-500 group-hover:text-neutral-900"
              : "border-white/5 text-neutral-400 group-hover:text-white"
          }`}
        >
          <span className="font-mono text-[11px]">{post.date}</span>
          <span
            className={`inline-flex items-center gap-1 font-semibold group-hover:translate-x-0.5 transition-transform ${
              isLight ? "text-neutral-900" : "text-[var(--theme-accent)]"
            }`}
          >
            <span>{lang === "id" ? "Baca Artikel" : "Read Article"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </Link>
    </article>
  );
}
