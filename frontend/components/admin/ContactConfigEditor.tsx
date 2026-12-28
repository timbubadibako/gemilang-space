"use client";

import React, { useState, useEffect } from "react";
import { Check, Eye } from "lucide-react";
import { useCMS } from "@/lib/cms-context";

export function ContactConfigEditor({ onSaved }: { onSaved: () => void }) {
  const { cms, updateContactConfig } = useCMS();
  const cfg = cms.contactConfig;

  const [eyebrowId, setEyebrowId] = useState(cfg.eyebrow.id);
  const [headingId, setHeadingId] = useState(cfg.heading.id);
  const [subtitleId, setSubtitleId] = useState(cfg.subtitle.id);
  const [servicesText, setServicesText] = useState(cfg.serviceOptions.join("\n"));
  const [budgetsText, setBudgetsText] = useState(cfg.budgetOptions.join("\n"));

  useEffect(() => {
    setEyebrowId(cfg.eyebrow.id);
    setHeadingId(cfg.heading.id);
    setSubtitleId(cfg.subtitle.id);
    setServicesText(cfg.serviceOptions.join("\n"));
    setBudgetsText(cfg.budgetOptions.join("\n"));
  }, [cfg]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateContactConfig({
      eyebrow: { ...cfg.eyebrow, id: eyebrowId },
      heading: { ...cfg.heading, id: headingId },
      subtitle: { ...cfg.subtitle, id: subtitleId },
      serviceOptions: servicesText.split("\n").map((s) => s.trim()).filter(Boolean),
      budgetOptions: budgetsText.split("\n").map((s) => s.trim()).filter(Boolean),
    });
    onSaved();
  };

  return (
    <form
      onSubmit={handleSave}
      className="bg-white border border-zinc-200/80 rounded-2xl p-6 space-y-5"
    >
      <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
        <div>
          <h3 className="text-base font-bold text-zinc-900">
            Pengaturan Form Kontak & Pilihan Layanan
          </h3>
          <p className="text-xs text-zinc-500 mt-0.5">
            Atur judul, deskripsi, opsi layanan, dan rentang budget di form kontak (otomatis sync ke Supabase).
          </p>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-text)] text-white text-xs font-bold transition cursor-pointer"
        >
          <Check className="w-3.5 h-3.5" />
          Simpan Form Kontak
        </button>
      </div>

      {/* Live Preview Contact Header & Options */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-500">
            <Eye className="w-3.5 h-3.5" />
            Live Preview Form Kontak
          </span>
          <span className="text-[11px] text-zinc-400">
            Update otomatis saat mengetik
          </span>
        </div>

        <div
          className="rounded-2xl bg-[#F1F3F6] border border-neutral-200/90 p-5 sm:p-6 space-y-4"
          style={{
            backgroundImage:
              "radial-gradient(rgba(15,23,42,0.14) 1.5px, transparent 1.5px), radial-gradient(rgba(15,23,42,0.07) 1px, transparent 1px)",
            backgroundSize: "96px 96px, 32px 32px",
            backgroundPosition: "0 0, 16px 16px",
          }}
        >
          <div className="max-w-xl">
            <p className="text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-neutral-500 mb-1.5">
              {eyebrowId || "KONTAK"}
            </p>
            <h4 className="text-xl sm:text-2xl font-bold text-neutral-950 tracking-tight">
              {headingId || "Judul Form Kontak"}
            </h4>
            <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">
              {subtitleId}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="bg-white/90 border border-neutral-200 rounded-xl p-3">
              <div className="text-[10px] font-mono uppercase text-neutral-400 mb-1.5">
                Opsi Layanan
              </div>
              <div className="flex flex-wrap gap-1.5">
                {servicesText
                  .split("\n")
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((srv, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-800 font-medium"
                    >
                      {srv}
                    </span>
                  ))}
              </div>
            </div>
            <div className="bg-white/90 border border-neutral-200 rounded-xl p-3">
              <div className="text-[10px] font-mono uppercase text-neutral-400 mb-1.5">
                Rentang Budget
              </div>
              <div className="flex flex-wrap gap-1.5">
                {budgetsText
                  .split("\n")
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((b, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-800 font-medium"
                    >
                      {b}
                    </span>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 text-sm">
        <div>
          <label className="block text-xs font-semibold text-zinc-600 mb-1">Eyebrow</label>
          <input
            type="text"
            value={eyebrowId}
            onChange={(e) => setEyebrowId(e.target.value)}
            className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-zinc-600 mb-1">Judul Form Kontak</label>
          <input
            type="text"
            value={headingId}
            onChange={(e) => setHeadingId(e.target.value)}
            className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-zinc-600 mb-1">Subjudul</label>
          <textarea
            rows={2}
            value={subtitleId}
            onChange={(e) => setSubtitleId(e.target.value)}
            className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-600 mb-1">
              Opsi Jenis Layanan (1 baris = 1 pilihan)
            </label>
            <textarea
              rows={5}
              value={servicesText}
              onChange={(e) => setServicesText(e.target.value)}
              className="w-full px-3 py-2 border border-zinc-200 rounded-xl font-mono text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-600 mb-1">
              Opsi Alokasi Budget (1 baris = 1 pilihan)
            </label>
            <textarea
              rows={5}
              value={budgetsText}
              onChange={(e) => setBudgetsText(e.target.value)}
              className="w-full px-3 py-2 border border-zinc-200 rounded-xl font-mono text-xs"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
