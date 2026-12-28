"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, EyeOff } from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCMS } from "@/lib/cms-context";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface TestimonialsSectionProps {
  lang: "id" | "en";
}

interface Testimonial {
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

export function TestimonialsSection({ lang }: TestimonialsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const { cms } = useCMS();
  const testimonials = cms.testimonials || [];

  const checkScrollability = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 20);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 20);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScrollability();
    el.addEventListener("scroll", checkScrollability, { passive: true });
    window.addEventListener("resize", checkScrollability);
    return () => {
      el.removeEventListener("scroll", checkScrollability);
      window.removeEventListener("resize", checkScrollability);
    };
  }, []);

  // GSAP ScrollTrigger animation for section header and cards
  useEffect(() => {
    if (!containerRef.current || !scrollRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Header fade up
      gsap.fromTo(
        ".testimonials-header",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // 2. Initial visible cards stagger
      const cards = scrollRef.current?.children;
      if (cards && cards.length > 0) {
        gsap.fromTo(
          Array.from(cards).slice(0, 4),
          { x: 40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: scrollRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [lang]);

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 480;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="testimonials"
      ref={containerRef}
      className="relative w-full bg-[#F4F4F6] text-neutral-950 py-20 sm:py-28 lg:py-32 z-30 transition-colors overflow-hidden"
    >
      {/* ============================================================== */}
      {/* 1. HEADER AREA                                                 */}
      {/* ============================================================== */}
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-8">
        <div className="testimonials-header flex flex-col md:flex-row md:items-end justify-between gap-6 lg:gap-12">
          {/* Left: Eyebrow + Headline */}
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-mono font-medium tracking-[0.06em] text-neutral-600 uppercase">
              {lang === "id" ? "100% KEPUASAN KLIEN" : "100% SATISFACTION"}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[50px] font-bold tracking-[-0.04em] text-neutral-950 leading-[1.12] mt-3">
              {lang === "id" ? (
                <>
                  Kisah Dari Rekan Kerja
                  <br />
                  Yang Berkolaborasi Bersama Kami
                </>
              ) : (
                <>
                  Stories From People
                  <br />
                  We&apos;ve Built With
                </>
              )}
            </h2>
          </div>

          {/* Right: Subtitle */}
          <div className="max-w-md">
            <p className="text-neutral-600 text-xs sm:text-[14px] leading-relaxed font-normal">
              {lang === "id" ? (
                <>
                  Dari sistem kasir toko, e-commerce otomatis, hingga portal layanan publik, kami membantu pemilik bisnis dan institusi membangun sistem yang andal dan siap pakai.
                </>
              ) : (
                <>
                  From retail POS systems and automated e-commerce to civic service portals, we help business owners and teams ship reliable, production-ready software.
                </>
              )}
            </p>
          </div>
        </div>

        {/* ============================================================== */}
        {/* 2. CAROUSEL TRACK WITH MAGNETIC SNAP-TO-CENTER & FADE VIGNETTE */}
        {/* ============================================================== */}
        <div className="relative w-full mt-10 sm:mt-14 group">
          
          {/* Left Smooth Fade Vignette: Ultra-smooth multi-stop cubic gradient (matches #F4F4F6) */}
          <div
            className={`absolute left-0 top-0 bottom-0 w-24 sm:w-36 lg:w-48 pointer-events-none z-20 transition-opacity duration-500 ${
              canScrollLeft ? "opacity-100" : "opacity-0"
            }`}
            style={{
              background:
                "linear-gradient(to right, #F4F4F6 0%, rgba(244,244,246,0.96) 20%, rgba(244,244,246,0.80) 45%, rgba(244,244,246,0.45) 70%, rgba(244,244,246,0.15) 88%, transparent 100%)",
            }}
          />

          {/* Right Smooth Fade Vignette: Ultra-smooth multi-stop cubic gradient (matches #F4F4F6) */}
          <div
            className={`absolute right-0 top-0 bottom-0 w-24 sm:w-36 lg:w-48 pointer-events-none z-20 transition-opacity duration-500 ${
              canScrollRight ? "opacity-100" : "opacity-0"
            }`}
            style={{
              background:
                "linear-gradient(to left, #F4F4F6 0%, rgba(244,244,246,0.96) 20%, rgba(244,244,246,0.80) 45%, rgba(244,244,246,0.45) 70%, rgba(244,244,246,0.15) 88%, transparent 100%)",
            }}
          />

          {/* Floating Circular Arrow Control (Left - visible when scrolled) */}
          {canScrollLeft && (
            <button
              type="button"
              onClick={() => handleScroll("left")}
              aria-label="Previous testimonial"
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/20 hover:bg-black/35 backdrop-blur-md text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
          )}

          {/* Floating Circular Arrow Control (Right - overlaid on top of cards) */}
          {canScrollRight && (
            <button
              type="button"
              onClick={() => handleScroll("right")}
              aria-label="Next testimonial"
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/20 hover:bg-black/35 backdrop-blur-md text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
            >
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          )}

          {/* Scrollable Container with Magnetic Center Snap */}
          <div
            ref={scrollRef}
            className="flex items-stretch gap-3 sm:gap-3.5 overflow-x-auto scrollbar-none pb-4 snap-x snap-mandatory scroll-smooth"
          >
          {testimonials.length > 0 ? (
            testimonials.map((item) => {
            if (item.coverImage) {
              return (
                /* Card 1: 5U AI with Square Photo (Compact 4px padding frame) */
                <div
                  key={item.id}
                  className="snap-center shrink-0 w-[340px] sm:w-[760px] md:w-[820px] h-auto sm:h-[460px] rounded-xl bg-white border-0 p-1 flex flex-col sm:flex-row gap-2 select-none shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-transform duration-300"
                >
                  {/* Photo Inset with 4px margin & rounded-lg corners */}
                  <div className="relative w-full sm:w-[448px] h-[320px] sm:h-full rounded-lg overflow-hidden bg-neutral-900 shrink-0">
                    <Image
                      src={item.coverImage}
                      alt={item.brand}
                      fill
                      sizes="(max-width: 640px) 100vw, 448px"
                      className="object-cover object-center"
                      priority
                      unoptimized
                    />
                  </div>

                  {/* Right Content Column */}
                  <div className="flex flex-col justify-between flex-1 min-w-0 p-6 sm:p-7">
                    <div>
                      {/* Brand Header */}
                      <div className="flex items-center gap-2.5 mb-5">
                        <div className={`w-6 h-6 rounded flex items-center justify-center font-bold text-xs ${item.brandColor || "bg-neutral-950 text-white"} tracking-tight`}>
                          {item.brand.slice(0, 2).toUpperCase()}
                        </div>
                        <span className="font-bold text-sm sm:text-base text-neutral-950 tracking-tight">
                          {item.brand}
                        </span>
                      </div>

                      {/* Quote */}
                      <p className="text-[13.5px] sm:text-[14.5px] text-neutral-800 leading-relaxed font-normal">
                        {item.quote[lang]}
                      </p>

                      {/* Badge */}
                      {item.badge && (
                        <div className="mt-4">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[10.5px] font-mono font-bold bg-[var(--theme-accent)]/15 text-[#008B7A]">
                            {item.badge}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Author Info */}
                    <div className="flex items-center gap-3 pt-5 mt-4 border-t border-neutral-100">
                      {item.avatarUrl ? (
                        <div className="relative w-9 h-9 rounded-full overflow-hidden bg-neutral-200 shrink-0">
                          <Image
                            src={item.avatarUrl}
                            alt={item.author}
                            fill
                            sizes="36px"
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-neutral-200 text-neutral-800 flex items-center justify-center font-bold text-xs shrink-0">
                          {item.initials || item.author.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div className="truncate">
                        <p className="text-xs sm:text-[13px] font-bold text-neutral-950 leading-tight">
                          {item.author}
                        </p>
                        <p className="text-[11px] text-neutral-500 truncate mt-0.5">
                          {item.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            /* Standard Cards: Pure White Box, No Border, 12px Rounded Corners */
            return (
              <div
                key={item.id}
                className="snap-center shrink-0 w-[300px] sm:w-[350px] md:w-[370px] h-[460px] rounded-xl bg-white border-0 p-7 sm:p-8 flex flex-col justify-between select-none shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-transform duration-300"
              >
                <div>
                  {/* Brand Header */}
                  <div className="flex items-center gap-2.5 mb-5">
                    {item.id === "nda" ? (
                      <EyeOff className="w-5 h-5 text-neutral-400 shrink-0" />
                    ) : (
                      <div className={`w-6 h-6 rounded-md ${item.brandColor || "bg-neutral-950"} text-white flex items-center justify-center font-bold text-[10px] shrink-0`}>
                        {item.brand.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <span className="font-bold text-sm sm:text-base text-neutral-950 tracking-tight">
                      {item.brand}
                    </span>
                  </div>

                  {/* Quote */}
                  <p className="text-[13px] sm:text-[14px] text-neutral-800 leading-relaxed font-normal">
                    {item.quote[lang]}
                  </p>

                  {/* Badge */}
                  {item.badge && (
                    <div className="mt-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-neutral-100 text-neutral-600">
                        {item.badge}
                      </span>
                    </div>
                  )}
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-3 pt-5 mt-4 border-t border-neutral-100">
                  {item.avatarUrl ? (
                    <div className="relative w-9 h-9 rounded-full overflow-hidden bg-neutral-200 shrink-0">
                      <Image
                        src={item.avatarUrl}
                        alt={item.author}
                        fill
                        sizes="36px"
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-neutral-200 text-neutral-800 flex items-center justify-center font-bold text-xs shrink-0">
                      {item.initials || item.author.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div className="truncate">
                    <p className="text-xs sm:text-[13px] font-bold text-neutral-950 leading-tight">
                      {item.author}
                    </p>
                    <p className="text-[11px] text-neutral-500 truncate mt-0.5">
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          /* Template Card Kosong */
          <div className="w-full min-h-[220px] rounded-2xl bg-white border border-neutral-200/80 p-8 sm:p-10 flex flex-col items-center justify-center text-center shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200/60 flex items-center justify-center text-teal-700 font-mono font-bold text-xs mb-3">
              ULASAN
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-neutral-900 tracking-tight">
              {lang === "id" ? "Ulasan Klien Sedang Dikurasi" : "Client Reviews Under Curation"}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-500 max-w-md mt-1.5 leading-relaxed">
              {lang === "id"
                ? "Testimoni resmi dari mitra dan founder akan ditampilkan di sini setelah proses kurasi rilis selesai via CMS."
                : "Official client testimonials will appear here once approved and published via the CMS."}
            </p>
          </div>
        )}
        </div>

      </div>
    </div>
  </section>
);
}
