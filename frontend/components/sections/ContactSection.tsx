"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, MessageSquare, Clock, Send } from "lucide-react";
import { useCMS } from "@/lib/cms-context";

interface ContactSectionProps {
  lang: "id" | "en";
  whatsappNumber: string;
}

type ContactMode = "project" | "subscription";

export function ContactSection({ lang, whatsappNumber }: ContactSectionProps) {
  const { cms } = useCMS();
  const cfg = cms.contactConfig;

  const [mode, setMode] = useState<ContactMode>("project");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(cfg.serviceOptions[0] || "");
  const [budget, setBudget] = useState(cfg.budgetOptions[0] || "");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isEmail = contact.includes("@");
    const chosenService =
      mode === "subscription"
        ? "Dedicated IT Partner (Rp 4 Jt/bln)"
        : service || cfg.serviceOptions[0] || "Custom Project";

    // Log lead to Supabase in background (shows up in /admin/leads)
    fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "contact_form",
        name: name.trim() || "Calon Klien",
        email: isEmail ? contact.trim() : undefined,
        whatsapp: !isEmail ? contact.trim() || whatsappNumber : undefined,
        company: company.trim() || undefined,
        service_interest: chosenService,
        budget_estimate: mode === "subscription" ? "Rp 4 Jt/bln" : budget || "Fleksibel",
        message: message.trim() || "-",
      }),
    }).catch(() => {});

    const waText =
      lang === "id"
        ? `Halo Gemilang, saya *${name || "Calon Klien"}* (${company || "-"}).\nKontak: ${contact || "-"}\nKebutuhan: ${chosenService}\nEstimasi Budget: ${mode === "subscription" ? "Rp 4 Jt/bln" : budget || "Fleksibel"}\nCatatan: ${message || "-"}`
        : `Hello Gemilang, I'm *${name || "Client"}* (${company || "-"}).\nContact: ${contact || "-"}\nInterest: ${chosenService}\nBudget: ${mode === "subscription" ? "Rp 4M/mo" : budget || "Flexible"}\nNotes: ${message || "-"}`;

    setSubmitted(true);
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="contact"
      className="w-full bg-white text-neutral-950 py-20 sm:py-28 border-t border-neutral-200/80"
    >
      <div className="w-full max-w-[1160px] mx-auto px-5 sm:px-7 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-neutral-500 mb-3">
            {cfg.eyebrow[lang]}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.035em] leading-[1.12] text-neutral-950">
            {cfg.heading[lang]}
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 mt-4 leading-relaxed">
            {cfg.subtitle[lang]}
          </p>
        </div>

        {/* Light Grey Dot-Matrix Form Card (Matches Root Design System) */}
        <div
          className="rounded-3xl border border-neutral-300/90 bg-[#F1F3F6] text-neutral-950 p-6 sm:p-10 shadow-2xl"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(15, 23, 42, 0.2) 1.4px, transparent 1.4px), radial-gradient(circle, rgba(15, 23, 42, 0.08) 1px, transparent 1px)",
            backgroundSize: "96px 96px, 32px 32px",
            backgroundPosition: "0 0, 16px 16px",
          }}
        >
          {/* Mode Switcher Tabs */}
          <div className="inline-flex p-1.5 rounded-2xl bg-white/90 border border-neutral-200 mb-8">
            <button
              type="button"
              onClick={() => setMode("project")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                mode === "project"
                  ? "bg-[var(--theme-accent)] text-[var(--theme-accent-text)] shadow-xs"
                  : "text-neutral-600 hover:text-neutral-950"
              }`}
            >
              {lang === "id" ? "Proyek Sekali Bayar" : "One-Time Project"}
            </button>
            <button
              type="button"
              onClick={() => setMode("subscription")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                mode === "subscription"
                  ? "bg-[var(--theme-accent)] text-[var(--theme-accent-text)] shadow-xs"
                  : "text-neutral-600 hover:text-neutral-950"
              }`}
            >
              {lang === "id" ? "Dedicated IT Bulanan (4 Jt/bln)" : "Monthly Tech Squad"}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                  {lang === "id" ? "Nama Lengkap *" : "Full Name *"}
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Budi Santoso"
                  className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                  {lang === "id" ? "WhatsApp / Email *" : "WhatsApp / Email *"}
                </label>
                <input
                  required
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="0812xxxx atau email@bisnis.com"
                  className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                  {lang === "id" ? "Nama Usaha / Brand" : "Company / Brand"}
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Kopi Nusantara"
                  className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)]"
                />
              </div>

              {mode === "project" && (
                <>
                  <div>
                    <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                      {lang === "id" ? "Jenis Layanan" : "Service Type"}
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-950 focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)]"
                    >
                      {cfg.serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                      {lang === "id" ? "Perkiraan Budget" : "Estimated Budget"}
                    </label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-950 focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)]"
                    >
                      {cfg.budgetOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                {lang === "id" ? "Ceritakan Singkat Kebutuhanmu" : "Tell Us Briefly About Your Project"}
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === "id"
                    ? "Contoh: Mau bikin website katalog produk + sistem kasir yang bisa cetak struk thermal..."
                    : "Example: Looking to build a fast online catalog + POS with thermal receipt printing..."
                }
                className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)]"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-4 text-xs text-neutral-600">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-neutral-800" />
                  {lang === "id" ? "Respon < 15 menit" : "Reply < 15 mins"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-neutral-800" />
                  {lang === "id" ? "Langsung ke tim engineer" : "Direct to engineers"}
                </span>
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full bg-[var(--theme-accent)] text-[var(--theme-accent-text)] hover:brightness-105 text-sm font-bold transition shadow-sm cursor-pointer"
              >
                {submitted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{lang === "id" ? "Terkirim! Buka WhatsApp" : "Sent! Opening WhatsApp"}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{lang === "id" ? "Kirim & Ngobrol di WA" : "Send & Chat on WA"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
