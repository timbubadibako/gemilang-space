"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  Check,
  ArrowUpRight,
  MessageSquare,
  CreditCard,
  BarChart3,
  Printer,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useCMS } from "@/lib/cms-context";

interface PricingSectionProps {
  lang: "id" | "en";
  whatsappNumber: string;
  onOpenEstimator?: (tier?: string) => void;
}

type BasePlanId = "starter" | "pos" | "dedicated";

interface BasePlan {
  id: BasePlanId;
  label: { id: string; en: string };
  price: number;
  unit: { id: string; en: string };
}

interface AddonModule {
  id: string;
  name: { id: string; en: string };
  price: number;
  icon: React.ComponentType<{ className?: string }>;
}

const BASE_PLANS: BasePlan[] = [
  {
    id: "starter",
    label: { id: "Website Cepat", en: "Fast Website" },
    price: 1500000,
    unit: { id: "/proyek", en: "/project" },
  },
  {
    id: "pos",
    label: { id: "Sistem Kasir POS", en: "Retail POS" },
    price: 3500000,
    unit: { id: "/proyek", en: "/project" },
  },
  {
    id: "dedicated",
    label: { id: "Dedicated IT", en: "Dedicated Squad" },
    price: 4000000,
    unit: { id: "/bulan", en: "/month" },
  },
];

const ADDONS: AddonModule[] = [
  {
    id: "wa-bot",
    name: { id: "Otomasi Order & Bot WhatsApp", en: "WhatsApp Order Automation" },
    price: 750000,
    icon: MessageSquare,
  },
  {
    id: "payment",
    name: { id: "Payment Gateway (QRIS / VA)", en: "Payment Gateway (QRIS / VA)" },
    price: 750000,
    icon: CreditCard,
  },
  {
    id: "analytics",
    name: { id: "Dashboard Admin & Laporan", en: "Admin Dashboard & Analytics" },
    price: 1000000,
    icon: BarChart3,
  },
  {
    id: "thermal",
    name: { id: "Integrasi Printer Thermal & Barcode", en: "Thermal Printer & Barcode" },
    price: 500000,
    icon: Printer,
  },
  {
    id: "seo",
    name: { id: "Optimasi SEO & Google Indexing", en: "SEO & Google Indexing" },
    price: 500000,
    icon: Search,
  },
  {
    id: "care",
    name: { id: "Maintenance & Backup 6 Bulan", en: "6-Month Care & Backups" },
    price: 1000000,
    icon: ShieldCheck,
  },
];

const ADDON_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "wa-bot": MessageSquare,
  payment: CreditCard,
  analytics: BarChart3,
  thermal: Printer,
  seo: Search,
  care: ShieldCheck,
};

function formatRp(num: number): string {
  return new Intl.NumberFormat("id-ID").format(num);
}

export function PricingSection({
  lang,
  whatsappNumber,
  onOpenEstimator,
}: PricingSectionProps) {
  const { cms } = useCMS();
  const basePlans = cms.pricingBuilder.basePlans.length > 0 ? cms.pricingBuilder.basePlans : BASE_PLANS;
  const addons = cms.pricingBuilder.addons.length > 0 ? cms.pricingBuilder.addons : ADDONS;
  const alwaysIncluded = cms.pricingBuilder.alwaysIncluded[lang];

  const [basePlanId, setBasePlanId] = useState<string>(basePlans[0]?.id || "starter");
  const [selectedIds, setSelectedIds] = useState<string[]>([addons[0]?.id || "wa-bot"]);
  const priceWrapRef = useRef<HTMLDivElement>(null);

  const currentBase = basePlans.find((p) => p.id === basePlanId) || basePlans[0];
  const addonsTotal = addons
    .filter((a) => selectedIds.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);
  const grandTotal = currentBase.price + addonsTotal;
  const formattedTotal = formatRp(grandTotal);

  // Smooth spring-like blur-slide animation on price digits whenever total changes
  useEffect(() => {
    const wrap = priceWrapRef.current;
    if (!wrap) return;
    const chars = wrap.querySelectorAll(".price-digit");
    gsap.fromTo(
      chars,
      { y: 12, opacity: 0, filter: "blur(4px)", scale: 0.96 },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        scale: 1,
        duration: 0.36,
        stagger: 0.02,
        ease: "back.out(1.4)",
        overwrite: true,
      }
    );
  }, [formattedTotal]);

  const toggleAddon = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConsultClick = () => {
    if (onOpenEstimator) {
      onOpenEstimator(basePlanId);
      return;
    }
    const chosenNames = addons
      .filter((a) => selectedIds.includes(a.id))
      .map((a) => a.name[lang])
      .join(", ");
    const text =
      lang === "id"
        ? `Halo Gemilang, saya tertarik paket ${currentBase.label.id} (Rp ${formatRp(currentBase.price)})${
            chosenNames ? ` + modul: ${chosenNames}` : ""
          }. Total estimasi: Rp ${formattedTotal}${currentBase.unit.id}.`
        : `Hello Gemilang, I'm interested in ${currentBase.label.en} (Rp ${formatRp(currentBase.price)})${
            chosenNames ? ` + add-ons: ${chosenNames}` : ""
          }. Total estimate: Rp ${formattedTotal}${currentBase.unit.en}.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="pricing"
      className="w-full bg-white text-neutral-950 py-20 sm:py-28 border-t border-neutral-200/80"
    >
      <div className="w-full max-w-[1080px] mx-auto px-5 sm:px-7 lg:px-8">
        {/* Centered Header — Clean Editorial, Zero Decorative Dots */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-[11px] font-mono font-bold uppercase tracking-widest text-neutral-700 mb-4">
            {lang === "id" ? "Rakit Paketmu" : "Build your plan"}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-neutral-950">
            {lang === "id"
              ? "Bayar sesuai yang bisnismu butuh"
              : "Only pay for what you need"}
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 mt-4 leading-relaxed max-w-xl">
            {lang === "id"
              ? "Mulai dari paket dasar lalu aktifkan modul yang beneran kepakai. Harga langsung terhitung otomatis — fleksibel tanpa biaya tersembunyi."
              : "Start with a base plan and toggle only the modules you actually need. Real-time transparent pricing, zero waste."}
          </p>
        </div>

        {/* Equal-Height Dual Card Interactive Builder */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-10 items-stretch">
          {/* LEFT: Base Plan Switcher + Add-on Modules (Matches Right Card Height) */}
          <div className="flex flex-col justify-between h-full">
            <div>
              <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-neutral-100 border border-neutral-200/70 w-fit mb-6">
                {basePlans.map((plan) => {
                  const active = plan.id === basePlanId;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setBasePlanId(plan.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? "bg-[var(--theme-accent)] text-[var(--theme-accent-text)] shadow-xs"
                          : "text-neutral-600 hover:text-neutral-950"
                      }`}
                    >
                      {plan.label[lang]}
                    </button>
                  );
                })}
              </div>

              <div className="mb-3">
                <h3 className="text-base font-bold text-neutral-950">
                  {lang === "id" ? "Modul tambahan" : "Add-on modules"}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
                  {lang === "id"
                    ? "Geser tombol fitur yang dibutuhkan. Estimasi langsung update."
                    : "Toggle the features you need. Price updates in real-time."}
                </p>
              </div>
            </div>

            <div className="divide-y divide-neutral-100 flex-1 flex flex-col justify-between">
              {addons.map((addon) => {
                const isOn = selectedIds.includes(addon.id);
                const Icon = ADDON_ICONS[addon.id] || Sparkles;
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className="w-full py-3.5 flex items-center justify-between gap-4 text-left group cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                          isOn
                            ? "bg-[var(--theme-accent)] text-[var(--theme-accent-text)]"
                            : "bg-neutral-100 text-neutral-500 group-hover:bg-neutral-200/80"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-neutral-900">
                          {addon.name[lang]}
                        </div>
                        <div className="text-xs font-mono text-neutral-500 tabular-nums">
                          +Rp {formatRp(addon.price)}
                        </div>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 shrink-0 flex items-center ${
                        isOn ? "bg-[var(--theme-accent)]" : "bg-neutral-200"
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform duration-200 ${
                          isOn ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Live Summary Card (Equal Height, Top-to-Bottom Balanced) */}
          <div className="rounded-3xl bg-[#F4F5F7] border border-neutral-200/80 p-7 sm:p-9 h-full flex flex-col justify-between">
            <div>
              <div className="text-base font-bold text-neutral-950">
                {lang === "id" ? "Paket pilihanmu" : "Your plan"}
              </div>
              <p className="text-xs text-neutral-600 mt-0.5">
                {currentBase.label[lang]} + {selectedIds.length}{" "}
                {lang === "id" ? "modul dipilih" : "add-ons selected"}
              </p>

              {/* Animated Rolling Price */}
              <div className="mt-6 flex items-baseline gap-1.5 flex-wrap">
                <span className="text-xl font-bold text-neutral-600">Rp</span>
                <div
                  ref={priceWrapRef}
                  className="inline-flex items-baseline text-4xl sm:text-5xl font-bold tracking-tight text-neutral-950 tabular-nums"
                >
                  {formattedTotal.split("").map((ch, i) => (
                    <span key={`${i}-${ch}`} className="price-digit inline-block">
                      {ch}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-mono text-neutral-600">
                  {currentBase.unit[lang]}
                </span>
              </div>

              <p className="text-xs font-mono text-neutral-600 mt-2 tabular-nums">
                Base: Rp {formatRp(currentBase.price)} + Add-ons: Rp{" "}
                {formatRp(addonsTotal)}
              </p>

              <button
                type="button"
                onClick={handleConsultClick}
                className="mt-6 w-full h-12 rounded-xl bg-[var(--theme-accent)] text-[var(--theme-accent-text)] hover:brightness-105 text-sm font-bold inline-flex items-center justify-center gap-2 transition cursor-pointer shadow-sm"
              >
                <span>
                  {lang === "id" ? "Ngobrol Soal Paket Ini" : "Start with this plan"}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Always Included */}
            <div className="mt-8 pt-6 border-t border-neutral-200/90">
              <div className="text-xs font-bold text-neutral-900 mb-3.5">
                {lang === "id" ? "Selalu termasuk" : "Always included"}
              </div>
              <ul className="space-y-3 text-sm text-neutral-600">
                {alwaysIncluded.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[var(--theme-accent)] text-[var(--theme-accent-text)] inline-flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
