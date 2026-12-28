"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Send } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { navItems, siteSettings } from "@/data/site-content";
import { getWorkBySlug, WORKS_DATA } from "@/data/works-data";
import { useCMS } from "@/lib/cms-context";

export default function WorkDetailPage() {
  const params = useParams<{ slug: string }>();
  const { cms } = useCMS();
  const [lang, setLang] = useState<"id" | "en">(cms.meta.defaultLanguage);
  const whatsappNumber = cms.meta.whatsappNumber || siteSettings.whatsappNumber;

  const work = getWorkBySlug(params?.slug || "") || WORKS_DATA[0];

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [question, setQuestion] = useState("");
  const [sent, setSent] = useState(false);

  const handleProjectInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const isEmail = contact.includes("@");
    fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "contact_form",
        name: name.trim() || "Calon Klien",
        email: isEmail ? contact.trim() : undefined,
        whatsapp: !isEmail ? contact.trim() || whatsappNumber : undefined,
        service_interest: `Tanya Proyek: ${work.client}`,
        message: question.trim() || `Tertarik proyek mirip ${work.title.id}`,
      }),
    }).catch(() => {});

    const waText =
      lang === "id"
        ? `Halo Gemilang, saya *${name || "Calon Klien"}* mau tanya-tanya soal proyek *${work.client}* (${work.title.id}).\nPertanyaan: ${question || "Boleh info estimasi & alurnya?"}`
        : `Hello Gemilang, I'm *${name || "Client"}* asking about the *${work.client}* project (${work.title.en}).\nQuestion: ${question || "Could you share timeline and estimate?"}`;

    setSent(true);
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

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
        {/* Header & Hero Image */}
        <section className="w-full pt-10 sm:pt-14 pb-12">
          <div className="w-full max-w-[1040px] mx-auto px-5 sm:px-7 lg:px-8">
            <Link
              href="/works"
              className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-neutral-500 hover:text-neutral-950 transition mb-8"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lang === "id" ? "Semua Karya" : "All Works"}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="inline-flex px-3 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-800 text-[11px] font-mono font-bold uppercase tracking-wider">
                {work.client}
              </span>
              <span className="text-xs font-mono text-neutral-500">
                {work.category} · {work.year}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.1] text-neutral-950">
              {work.title[lang]}
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed mt-5 max-w-2xl">
              {work.summary[lang]}
            </p>

            {/* Impact + Tech Stack Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 mt-8 pt-6 border-t border-neutral-200">
              <div className="text-sm font-semibold text-neutral-900">
                ✓ {work.impact[lang]}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {work.techStack.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-700 text-[11px] font-mono font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Cover Image */}
            <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden bg-neutral-100 border border-neutral-200 mt-10">
              <Image
                src={work.imageUrl}
                alt={work.title[lang]}
                fill
                priority
                className="object-cover"
              />
            </div>

            {/* Challenge & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14 pt-10 border-t border-neutral-200">
              <div className="space-y-2.5">
                <p className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500">
                  {lang === "id" ? "Tantangan Awal" : "The Challenge"}
                </p>
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  {work.challenge[lang]}
                </p>
              </div>
              <div className="space-y-2.5">
                <p className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500">
                  {lang === "id" ? "Solusi Yang Dibangun" : "What We Built"}
                </p>
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  {work.solution[lang]}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Closing Section: Tanya-Tanya Soal Proyek Ini */}
        <section className="w-full py-16 sm:py-24 bg-[#F5F6F8] border-t border-neutral-200">
          <div className="w-full max-w-[820px] mx-auto px-5 sm:px-7 lg:px-8">
            <div className="text-center mb-8">
              <p className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-neutral-500 mb-2">
                {lang === "id" ? "TANYA-TANYA SOAL PROYEK INI" : "ASK ABOUT THIS PROJECT"}
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                {lang === "id"
                  ? `Mau bikin sistem mirip ${work.client}?`
                  : `Want something similar to ${work.client}?`}
              </h2>
              <p className="text-sm text-neutral-600 mt-2.5">
                {lang === "id"
                  ? "Tanya dulu aja soal estimasi, waktu pengerjaan, atau penyesuaian buat bisnismu — gratis."
                  : "Ask freely about timeline, budget, or how we can tailor this for your workflow."}
              </p>
            </div>

            <form
              onSubmit={handleProjectInquiry}
              className="rounded-3xl bg-white border border-neutral-200 p-6 sm:p-8 shadow-sm space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === "id" ? "Nama kamu *" : "Your name *"}
                  className="w-full bg-[#F8F9FA] border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)]"
                />
                <input
                  required
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={lang === "id" ? "WhatsApp / Email *" : "WhatsApp / Email *"}
                  className="w-full bg-[#F8F9FA] border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)]"
                />
              </div>
              <textarea
                rows={3}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={
                  lang === "id"
                    ? `Tulis pertanyaanmu soal ${work.title.id}...`
                    : `Ask anything about ${work.title.en}...`
                }
                className="w-full bg-[#F8F9FA] border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)]"
              />
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full bg-[var(--theme-accent)] text-[var(--theme-accent-text)] hover:brightness-105 text-sm font-bold transition cursor-pointer"
              >
                {sent ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{lang === "id" ? "Terkirim! Lanjut di WA" : "Sent! Opening WA"}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{lang === "id" ? "Tanya Proyek Ini di WA" : "Ask on WhatsApp"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
