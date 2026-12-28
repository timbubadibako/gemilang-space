"use client";

import React, { useState, useEffect } from "react";
import { Plus, Trash2, Check, ArrowRight, ShieldCheck, Eye } from "lucide-react";
import { useCMS } from "@/lib/cms-context";

export function HeroCardEditor({ onSaved }: { onSaved: () => void }) {
  const { cms, updateHeroCard } = useCMS();
  const hc = cms.heroCard;

  const [eyebrowId, setEyebrowId] = useState(hc.eyebrow.id);
  const [eyebrowEn, setEyebrowEn] = useState(hc.eyebrow.en);
  const [leadId, setLeadId] = useState(hc.headlineLead.id);
  const [leadMutedId, setLeadMutedId] = useState(hc.headlineLeadMuted.id);
  const [tailMutedId, setTailMutedId] = useState(hc.headlineTailMuted.id);
  const [tailBoldId, setTailBoldId] = useState(hc.headlineTailBold.id);
  const [wordsId, setWordsId] = useState(hc.rotatingWords.id.join("\n"));
  const [descId, setDescId] = useState(hc.description.id);
  const [ctaPrimaryId, setCtaPrimaryId] = useState(hc.ctaPrimary.id);
  const [ctaSecondaryId, setCtaSecondaryId] = useState(hc.ctaSecondary.id);
  const [warrantyLabel, setWarrantyLabel] = useState(hc.warrantyLabel);
  const [warrantyTitle, setWarrantyTitle] = useState(hc.warrantyTitle);
  const [clients, setClients] = useState<string[]>(hc.highlightedClients);
  const [newClient, setNewClient] = useState("");

  useEffect(() => {
    setEyebrowId(hc.eyebrow.id);
    setEyebrowEn(hc.eyebrow.en);
    setLeadId(hc.headlineLead.id);
    setLeadMutedId(hc.headlineLeadMuted.id);
    setTailMutedId(hc.headlineTailMuted.id);
    setTailBoldId(hc.headlineTailBold.id);
    setWordsId(hc.rotatingWords.id.join("\n"));
    setDescId(hc.description.id);
    setCtaPrimaryId(hc.ctaPrimary.id);
    setCtaSecondaryId(hc.ctaSecondary.id);
    setWarrantyLabel(hc.warrantyLabel);
    setWarrantyTitle(hc.warrantyTitle);
    setClients(hc.highlightedClients);
  }, [hc]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedWordsId = wordsId
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    updateHeroCard({
      eyebrow: { id: eyebrowId, en: eyebrowEn || eyebrowId },
      headlineLead: { ...hc.headlineLead, id: leadId },
      headlineLeadMuted: { ...hc.headlineLeadMuted, id: leadMutedId },
      headlineTailMuted: { ...hc.headlineTailMuted, id: tailMutedId },
      headlineTailBold: { ...hc.headlineTailBold, id: tailBoldId },
      rotatingWords: {
        id: parsedWordsId.length > 0 ? parsedWordsId : hc.rotatingWords.id,
        en: hc.rotatingWords.en,
      },
      description: { ...hc.description, id: descId },
      ctaPrimary: { ...hc.ctaPrimary, id: ctaPrimaryId },
      ctaSecondary: { ...hc.ctaSecondary, id: ctaSecondaryId },
      highlightedClients: clients.filter((c) => c.trim().length > 0),
      warrantyLabel,
      warrantyTitle,
    });
    onSaved();
  };

  const handleAddClient = () => {
    const trimmed = newClient.trim();
    if (!trimmed) return;
    setClients((prev) => [...prev, trimmed]);
    setNewClient("");
  };

  const handleRemoveClient = (idx: number) => {
    setClients((prev) => prev.filter((_, i) => i !== idx));
  };

  const previewWord =
    wordsId
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean)[0] || "Website Toko & Katalog Cepat";

  return (
    <form
      onSubmit={handleSave}
      className="bg-white border border-zinc-200/80 rounded-2xl p-6 space-y-6"
    >
      <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
        <div>
          <h3 className="text-base font-bold text-zinc-900">
            Edit Teks & Highlighted Hero Card
          </h3>
          <p className="text-xs text-zinc-500 mt-0.5">
            Semua perubahan otomatis tersimpan ke Supabase & trigger revalidate halaman depan.
          </p>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-text)] text-white text-xs font-bold transition cursor-pointer"
        >
          <Check className="w-3.5 h-3.5" />
          Simpan Hero Card
        </button>
      </div>

      {/* Live Preview Hero Card */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-500">
            <Eye className="w-3.5 h-3.5" />
            Live Preview Hero Card
          </span>
          <span className="text-[11px] text-zinc-400">
            Update otomatis saat mengetik
          </span>
        </div>

        <div
          className="rounded-2xl bg-[#F1F3F6] border border-neutral-200/90 p-6 sm:p-8 overflow-hidden"
          style={{
            backgroundImage:
              "radial-gradient(rgba(15,23,42,0.16) 1.5px, transparent 1.5px), radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px)",
            backgroundSize: "96px 96px, 32px 32px",
            backgroundPosition: "0 0, 16px 16px",
          }}
        >
          <p className="text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-neutral-500 mb-3">
            {eyebrowId || "EYEBROW HERO"}
          </p>

          <h4 className="text-2xl sm:text-3xl font-bold tracking-tight leading-[1.15] text-neutral-950 max-w-2xl">
            <span>{leadId} </span>
            <span className="text-neutral-500 font-semibold">{leadMutedId}</span>
            <span className="block text-[var(--theme-accent)] my-1">
              {previewWord}
            </span>
            <span className="text-neutral-500 font-semibold">{tailMutedId} </span>
            <span>{tailBoldId}</span>
          </h4>

          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mt-3 max-w-xl">
            {descId}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--theme-accent)] text-[var(--theme-accent-text)] text-xs font-semibold shadow-xs">
              <span>{ctaPrimaryId || "CTA Utama"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-neutral-200 text-neutral-800 text-xs font-semibold">
              {ctaSecondaryId || "CTA Sekunder"}
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 border border-neutral-200/80 text-[10px] select-none">
              <ShieldCheck className="w-3.5 h-3.5 text-neutral-700" />
              <span className="font-mono uppercase tracking-wider text-neutral-500">
                {warrantyLabel}
              </span>
              <span className="font-semibold text-neutral-900">{warrantyTitle}</span>
            </span>
          </div>

          {clients.length > 0 && (
            <div className="mt-5 pt-4 border-t border-neutral-200/80 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono text-neutral-600">
              {clients.map((client, idx) => (
                <React.Fragment key={`${client}-${idx}`}>
                  <span className="font-semibold text-neutral-800">{client}</span>
                  {idx < clients.length - 1 && (
                    <span className="text-neutral-400">/</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div>
          <label className="block text-xs font-semibold text-zinc-600 mb-1">
            Eyebrow (ID)
          </label>
          <input
            type="text"
            value={eyebrowId}
            onChange={(e) => setEyebrowId(e.target.value)}
            className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-zinc-600 mb-1">
            Eyebrow (EN)
          </label>
          <input
            type="text"
            value={eyebrowEn}
            onChange={(e) => setEyebrowEn(e.target.value)}
            className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-600 mb-1">
            Headline Baris 1 (Tebal)
          </label>
          <input
            type="text"
            value={leadId}
            onChange={(e) => setLeadId(e.target.value)}
            className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-zinc-600 mb-1">
            Headline Baris 1 (Abu-abu)
          </label>
          <input
            type="text"
            value={leadMutedId}
            onChange={(e) => setLeadMutedId(e.target.value)}
            className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-600 mb-1">
            Headline Baris 3 (Abu-abu)
          </label>
          <input
            type="text"
            value={tailMutedId}
            onChange={(e) => setTailMutedId(e.target.value)}
            className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-zinc-600 mb-1">
            Headline Baris 3 (Tebal)
          </label>
          <input
            type="text"
            value={tailBoldId}
            onChange={(e) => setTailBoldId(e.target.value)}
            className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-zinc-600 mb-1">
            Teks Solusi Bergantian (1 baris = 1 item)
          </label>
          <textarea
            rows={4}
            value={wordsId}
            onChange={(e) => setWordsId(e.target.value)}
            className="w-full px-3 py-2 border border-zinc-200 rounded-xl font-mono text-xs"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-zinc-600 mb-1">
            Paragraf Deskripsi Hero
          </label>
          <textarea
            rows={3}
            value={descId}
            onChange={(e) => setDescId(e.target.value)}
            className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-600 mb-1">
            Tombol CTA Utama
          </label>
          <input
            type="text"
            value={ctaPrimaryId}
            onChange={(e) => setCtaPrimaryId(e.target.value)}
            className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-zinc-600 mb-1">
            Tombol CTA Sekunder
          </label>
          <input
            type="text"
            value={ctaSecondaryId}
            onChange={(e) => setCtaSecondaryId(e.target.value)}
            className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-600 mb-1">
            Label Garansi (Baris Atas · Non-Clickable)
          </label>
          <input
            type="text"
            value={warrantyLabel}
            onChange={(e) => setWarrantyLabel(e.target.value)}
            className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-zinc-600 mb-1">
            Label Garansi (Baris Bawah)
          </label>
          <input
            type="text"
            value={warrantyTitle}
            onChange={(e) => setWarrantyTitle(e.target.value)}
            className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
          />
        </div>
      </div>

      {/* Highlighted Clients CRUD */}
      <div className="border-t border-zinc-100 pt-5 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-zinc-700">
          Highlighted Clients di Hero Card
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={newClient}
            onChange={(e) => setNewClient(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddClient();
              }
            }}
            placeholder="Tambah nama klien / mitra..."
            className="flex-1 px-3 py-2 text-sm border border-zinc-200 rounded-xl"
          />
          <button
            type="button"
            onClick={handleAddClient}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Tambah
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {clients.map((c, idx) => (
            <div
              key={`${c}-${idx}`}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-semibold text-zinc-800"
            >
              <span>{c}</span>
              <button
                type="button"
                onClick={() => handleRemoveClient(idx)}
                className="text-zinc-400 hover:text-red-600 cursor-pointer"
                title="Hapus"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
