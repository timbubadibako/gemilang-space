"use client";

import React, { useState, useEffect } from "react";
import { Plus, Trash2, Check, Eye } from "lucide-react";
import {
  PricingAddonItem,
  PricingBasePlanItem,
  useCMS,
} from "@/lib/cms-context";

export function PricingBuilderEditor({ onSaved }: { onSaved: () => void }) {
  const { cms, updatePricingBuilder } = useCMS();
  const pb = cms.pricingBuilder;

  const [basePlans, setBasePlans] = useState<PricingBasePlanItem[]>(pb.basePlans);
  const [addons, setAddons] = useState<PricingAddonItem[]>(pb.addons);
  const [includedId, setIncludedId] = useState(pb.alwaysIncluded.id.join("\n"));
  const [previewPlanIdx, setPreviewPlanIdx] = useState(0);

  const activePreviewPlan = basePlans[previewPlanIdx] || basePlans[0];
  const previewIncludedList = includedId
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  useEffect(() => {
    setBasePlans(pb.basePlans);
    setAddons(pb.addons);
    setIncludedId(pb.alwaysIncluded.id.join("\n"));
  }, [pb]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updatePricingBuilder({
      basePlans,
      addons,
      alwaysIncluded: {
        id: includedId.split("\n").map((s) => s.trim()).filter(Boolean),
        en: pb.alwaysIncluded.en,
      },
    });
    onSaved();
  };

  return (
    <form
      onSubmit={handleSave}
      className="bg-white border border-zinc-200/80 rounded-2xl p-6 space-y-6"
    >
      <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
        <div>
          <h3 className="text-base font-bold text-zinc-900">
            Pricing Builder (Base Plan, Modul Add-on & Included)
          </h3>
          <p className="text-xs text-zinc-500 mt-0.5">
            Semua harga & modul di section Rakit Paketmu tersinkron ke Supabase + auto-revalidate.
          </p>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-text)] text-white text-xs font-bold transition cursor-pointer"
        >
          <Check className="w-3.5 h-3.5" />
          Simpan Pricing
        </button>
      </div>

      {/* Live Preview Pricing Builder */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-500">
            <Eye className="w-3.5 h-3.5" />
            Live Preview Rakit Paketmu
          </span>
          <span className="text-[11px] text-zinc-400">
            Klik paket untuk cek tampilan harga
          </span>
        </div>

        <div className="rounded-2xl bg-[#F4F5F7] border border-neutral-200 p-5 space-y-4">
          <div className="flex flex-wrap gap-2">
            {basePlans.map((plan, idx) => (
              <button
                key={plan.id}
                type="button"
                onClick={() => setPreviewPlanIdx(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                  idx === previewPlanIdx
                    ? "bg-[var(--theme-accent)] text-[var(--theme-accent-text)] shadow-2xs"
                    : "bg-white text-neutral-700 border border-neutral-200"
                }`}
              >
                {plan.label?.id || plan.id}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-white border border-neutral-200 p-4 space-y-2">
              <div className="text-[11px] font-mono uppercase text-neutral-500 font-semibold">
                Modul Tambahan ({addons.length})
              </div>
              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {addons.map((a, idx) => (
                  <div
                    key={a.id || idx}
                    className="flex items-center justify-between text-xs py-1 border-b border-neutral-100 last:border-0"
                  >
                    <span className="font-medium text-neutral-800 truncate pr-2">
                      {a.name?.id || a.name?.en || a.id}
                    </span>
                    <span className="font-mono text-[11px] text-neutral-500 shrink-0 tabular-nums">
                      +Rp {(a.price ?? 0).toLocaleString("id-ID")}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-[#0C0F14] text-white p-4 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono text-neutral-400">
                  {activePreviewPlan?.label?.id || "Paket"}
                </div>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className="text-2xl font-bold tracking-tight tabular-nums">
                    Rp {(activePreviewPlan?.price ?? 0).toLocaleString("id-ID")}
                  </span>
                  <span className="text-xs text-neutral-400">
                    {activePreviewPlan?.unit?.id || "/proyek"}
                  </span>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-white/10 space-y-1">
                {previewIncludedList.slice(0, 3).map((inc, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-[11px] text-neutral-300">
                    <Check className="w-3 h-3 text-[var(--theme-accent)] shrink-0" />
                    <span className="truncate">{inc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Base Plans */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-700">
            1. Paket Dasar (Base Plans)
          </span>
          <button
            type="button"
            onClick={() =>
              setBasePlans((prev) => [
                ...prev,
                {
                  id: `plan-${Date.now()}`,
                  label: { id: "Paket Baru", en: "New Plan" },
                  price: 2000000,
                  unit: { id: "/proyek", en: "/project" },
                },
              ])
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs font-semibold text-zinc-800 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Tambah Paket
          </button>
        </div>
        <div className="space-y-2">
          {basePlans.map((p, idx) => (
            <div key={p.id} className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-center">
              <input
                type="text"
                value={p.label.id}
                onChange={(e) => {
                  const next = [...basePlans];
                  next[idx] = { ...p, label: { ...p.label, id: e.target.value } };
                  setBasePlans(next);
                }}
                placeholder="Nama Paket"
                className="px-3 py-2 text-xs border border-zinc-200 rounded-xl"
              />
              <input
                type="number"
                value={p.price}
                onChange={(e) => {
                  const next = [...basePlans];
                  next[idx] = { ...p, price: Number(e.target.value) || 0 };
                  setBasePlans(next);
                }}
                placeholder="Harga (Rp)"
                className="px-3 py-2 text-xs border border-zinc-200 rounded-xl font-mono"
              />
              <input
                type="text"
                value={p.unit.id}
                onChange={(e) => {
                  const next = [...basePlans];
                  next[idx] = { ...p, unit: { ...p.unit, id: e.target.value } };
                  setBasePlans(next);
                }}
                placeholder="/proyek atau /bulan"
                className="px-3 py-2 text-xs border border-zinc-200 rounded-xl font-mono"
              />
              <button
                type="button"
                onClick={() => setBasePlans((prev) => prev.filter((_, i) => i !== idx))}
                className="justify-self-end p-2 text-zinc-400 hover:text-red-600 cursor-pointer"
                title="Hapus Paket"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Add-on Modules */}
      <div className="border-t border-zinc-100 pt-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-700">
            2. Modul Tambahan (Add-ons)
          </span>
          <button
            type="button"
            onClick={() =>
              setAddons((prev) => [
                ...prev,
                {
                  id: `addon-${Date.now()}`,
                  name: { id: "Modul Baru", en: "New Module" },
                  price: 500000,
                },
              ])
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs font-semibold text-zinc-800 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Tambah Modul
          </button>
        </div>
        <div className="space-y-2">
          {addons.map((a, idx) => (
            <div key={a.id} className="grid grid-cols-1 sm:grid-cols-[1fr_160px_40px] gap-2 items-center">
              <input
                type="text"
                value={a.name.id}
                onChange={(e) => {
                  const next = [...addons];
                  next[idx] = { ...a, name: { ...a.name, id: e.target.value } };
                  setAddons(next);
                }}
                placeholder="Nama Modul"
                className="px-3 py-2 text-xs border border-zinc-200 rounded-xl"
              />
              <input
                type="number"
                value={a.price}
                onChange={(e) => {
                  const next = [...addons];
                  next[idx] = { ...a, price: Number(e.target.value) || 0 };
                  setAddons(next);
                }}
                placeholder="Harga (Rp)"
                className="px-3 py-2 text-xs border border-zinc-200 rounded-xl font-mono"
              />
              <button
                type="button"
                onClick={() => setAddons((prev) => prev.filter((_, i) => i !== idx))}
                className="justify-self-end p-2 text-zinc-400 hover:text-red-600 cursor-pointer"
                title="Hapus Modul"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Always Included */}
      <div className="border-t border-zinc-100 pt-5 space-y-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700">
          3. Selalu Termasuk (1 baris = 1 item)
        </label>
        <textarea
          rows={4}
          value={includedId}
          onChange={(e) => setIncludedId(e.target.value)}
          className="w-full px-3 py-2 text-xs border border-zinc-200 rounded-xl font-mono"
        />
      </div>
    </form>
  );
}
