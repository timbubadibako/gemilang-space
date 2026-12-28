"use client";

import React, { useState, useEffect } from "react";
import { X, Check, Calculator, ArrowRight, ShieldCheck, MessageSquare } from "lucide-react";

interface EstimateDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  whatsappNumber: string;
  defaultTier?: string;
  lang?: "id" | "en";
}

interface ServiceOption {
  id: string;
  name: { id: string; en: string };
  basePrice: number;
  priceLabel: string;
  description: { id: string; en: string };
  badge?: { id: string; en: string };
}

const serviceOptions: ServiceOption[] = [
  {
    id: "landing",
    name: {
      id: "Starter UMKM (Website / Katalog Online)",
      en: "Starter MSME (Website / Online Catalog)",
    },
    basePrice: 1500000,
    priceLabel: "Rp 1.500.000",
    description: {
      id: "Website responsif cepat, katalog produk / jasa, tombol WhatsApp checkout, domain & cloud hosting siap pakai.",
      en: "Fast responsive website, product catalog, direct WhatsApp checkout, domain & high-speed cloud hosting.",
    },
    badge: { id: "HEMAT", en: "STARTER" },
  },
  {
    id: "pos",
    name: {
      id: "Sistem Kasir (POS) & Inventori Toko",
      en: "Point of Sale (POS) & Retail Inventory",
    },
    basePrice: 3500000,
    priceLabel: "Rp 3.500.000",
    description: {
      id: "Aplikasi kasir tablet/laptop/HP, scan barcode, cetak nota struk printer thermal, stok barang, & laporan laba-rugi realtime.",
      en: "POS on tablet/laptop/phone, barcode scanning, thermal receipt printing, live inventory ledger, & profit-loss reports.",
    },
    badge: { id: "POPULER", en: "POPULAR" },
  },
  {
    id: "app",
    name: {
      id: "Aplikasi Web / Mobile Custom",
      en: "Custom Web / Mobile Application",
    },
    basePrice: 4500000,
    priceLabel: "Mulai Rp 4.500.000",
    description: {
      id: "Platform spesifik alur bisnis, dashboard multi-user, web app Next.js atau mobile app Flutter lintas platform.",
      en: "Custom business platform, role-based dashboard, Next.js web application or Flutter cross-platform mobile app.",
    },
    badge: { id: "ENTERPRISE", en: "ENTERPRISE" },
  },
  {
    id: "dedicated",
    name: {
      id: "Tim Remote Bulanan (Dedicated Squad)",
      en: "Monthly Dedicated Tech Squad",
    },
    basePrice: 4000000,
    priceLabel: "Rp 4.000.000 / bln",
    description: {
      id: "Sewa tim engineer profesional bulanan. Bebas request fitur baru, perbaikan bug, otomasi, & maintenance server 24/7.",
      en: "Dedicated senior engineering squad on monthly retainer. Submit unlimited feature backlogs & 24/7 server upkeep.",
    },
    badge: { id: "BULANAN", en: "RETAINER" },
  },
];

interface AddonOption {
  id: string;
  name: { id: string; en: string };
  price: number;
  priceLabel: string;
  description: { id: string; en: string };
}

const addonOptions: AddonOption[] = [
  {
    id: "wa-notif",
    name: {
      id: "Otomasi Notifikasi WhatsApp",
      en: "Automated WhatsApp Notifications",
    },
    price: 500000,
    priceLabel: "+Rp 500.000",
    description: {
      id: "Kirim invoice, konfirmasi pesanan, dan resi otomatis ke nomor WhatsApp pelanggan.",
      en: "Auto-send invoices, order receipts, and shipping updates to customer WhatsApp.",
    },
  },
  {
    id: "payment-gateway",
    name: {
      id: "Integrasi QRIS & Pembayaran Otomatis",
      en: "QRIS & Automated Payment Gateway",
    },
    price: 750000,
    priceLabel: "+Rp 750.000",
    description: {
      id: "Terima bayar QRIS, Virtual Account, & transfer bank dengan verifikasi mutasi otomatis (Xendit / Midtrans).",
      en: "Accept QRIS, Virtual Accounts, and bank transfers with instant automated reconciliation.",
    },
  },
  {
    id: "thermal-hardware",
    name: {
      id: "Integrasi Printer Thermal & Barcode",
      en: "Thermal Printer & Barcode Hardware Setup",
    },
    price: 500000,
    priceLabel: "+Rp 500.000",
    description: {
      id: "Integrasi hardware kasir WebSerial/Bluetooth: printer nota thermal 58/80mm & scanner barcode.",
      en: "WebSerial & Bluetooth hardware integration: 58/80mm thermal receipt printers & barcode scanners.",
    },
  },
  {
    id: "ai-cs",
    name: {
      id: "Chatbot AI Customer Service 24/7",
      en: "24/7 AI Customer Service Chatbot",
    },
    price: 1000000,
    priceLabel: "+Rp 1.000.000",
    description: {
      id: "Asisten AI pintar yang paham katalog & menjawab tanya-jawab pembeli tanpa henti.",
      en: "Smart conversational AI trained on your catalog to handle customer inquiries 24/7.",
    },
  },
];

export function EstimateDrawer({
  isOpen,
  onClose,
  whatsappNumber,
  defaultTier,
  lang = "id",
}: EstimateDrawerProps) {
  const [selectedService, setSelectedService] = useState<string>("landing");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [clientName, setClientName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [notes, setNotes] = useState("");

  // Sync state whenever defaultTier or isOpen changes
  useEffect(() => {
    if (defaultTier === "starter") setSelectedService("landing");
    else if (defaultTier === "bisnis") setSelectedService("pos");
    else if (defaultTier === "dedicated") setSelectedService("dedicated");
    else if (defaultTier === "custom" || defaultTier === "app") setSelectedService("app");
    else setSelectedService("landing");
  }, [defaultTier, isOpen]);

  if (!isOpen) return null;

  const currentService = serviceOptions.find((s) => s.id === selectedService) || serviceOptions[0];

  const addonsTotal = selectedAddons.reduce((acc, addonId) => {
    const addon = addonOptions.find((a) => a.id === addonId);
    return acc + (addon ? addon.price : 0);
  }, 0);

  const grandTotal = currentService.basePrice + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  const handleSendWhatsapp = () => {
    const chosenAddonList = selectedAddons
      .map((id) => addonOptions.find((a) => a.id === id))
      .filter(Boolean) as AddonOption[];

    const chosenAddonSummary = chosenAddonList.length > 0
      ? chosenAddonList.map((a) => `${a.name[lang]} (${a.priceLabel})`).join(", ")
      : lang === "id" ? "Tidak ada (paket standar)" : "None (standard package)";

    let priceSummary = "";
    if (selectedService === "dedicated") {
      if (addonsTotal > 0) {
        priceSummary = `${formatRupiah(currentService.basePrice)}/bulan + ${formatRupiah(addonsTotal)} (fitur tambahan satu kali) = Total Bulan Pertama: ${formatRupiah(grandTotal)}`;
      } else {
        priceSummary = `${formatRupiah(currentService.basePrice)} / bulan`;
      }
    } else {
      priceSummary = formatRupiah(grandTotal);
    }

    const message = lang === "id"
      ? `Halo Mas Seeva / Tim Gemilang Space,

Saya ingin konsultasi proyek sistem digital:
- Kebutuhan Utama: ${currentService.name.id} (${currentService.priceLabel})
- Fitur Tambahan: ${chosenAddonSummary}
- Estimasi Biaya: ${priceSummary}
- Nama Pemesan: ${clientName.trim() || "-"}
- Nama Usaha/Bisnis: ${businessName.trim() || "-"}
- Catatan Tambahan: ${notes.trim() || "-"}

Mohon info ketersediaan slot pengerjaan dan alur mulainya. Terima kasih!`
      : `Hello Gemilang Space Team,

I would like to consult on a software project:
- Main Package: ${currentService.name.en} (${currentService.priceLabel})
- Add-ons: ${chosenAddonSummary}
- Total Estimate: ${priceSummary}
- Client Name: ${clientName.trim() || "-"}
- Business/Brand: ${businessName.trim() || "-"}
- Notes: ${notes.trim() || "-"}

Please inform us regarding timeline and kickoff steps. Thank you!`;

    // Log lead to Supabase in background (non-blocking)
    fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "estimator_drawer",
        name: clientName.trim() || businessName.trim() || "Calon Klien Estimator",
        whatsapp: whatsappNumber,
        company: businessName.trim() || undefined,
        service_interest: currentService.name[lang],
        budget_estimate: priceSummary,
        message: `Add-ons: ${chosenAddonSummary}\nCatatan: ${notes.trim() || "-"}`,
      }),
    }).catch(() => {});

    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${whatsappNumber}?text=${encoded}`;
    window.open(url, "_blank");
  };

  return (
    <div className="fixed inset-0 z-[70] flex justify-end animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-xl bg-[#090C14] text-white border-l border-white/10 h-full flex flex-col shadow-2xl z-10 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between bg-[#0B0F1A]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/30 flex items-center justify-center text-[var(--theme-accent)]">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold tracking-tight text-white flex items-center gap-2">
                {lang === "id" ? "Kalkulator Estimasi Proyek" : "Project Cost Estimator"}
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[var(--theme-accent)]/15 text-[var(--theme-accent)] border border-[var(--theme-accent)]/30 uppercase">
                  {lang === "id" ? "Langsung WA" : "Direct WA"}
                </span>
              </h3>
              <p className="text-xs text-neutral-400">
                {lang === "id"
                  ? "Pilih paket kebutuhan usaha Anda, hitung biaya, kirim rincian ke WhatsApp."
                  : "Select your business requirements, calculate cost, and forward breakdown to WhatsApp."}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Step 1: Pilih Paket Layanan */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-[var(--theme-accent)] text-black font-bold flex items-center justify-center text-[10px]">1</span>
                {lang === "id" ? "Pilih Kebutuhan Utama" : "Select Main Solution"}
              </label>
              <span className="text-[11px] text-neutral-500">Mulai Rp 1.5jt</span>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {serviceOptions.map((opt) => {
                const isSelected = selectedService === opt.id;
                return (
                  <div
                    key={opt.id}
                    onClick={() => setSelectedService(opt.id)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer select-none flex items-start justify-between gap-3 ${
                      isSelected
                        ? "bg-[var(--theme-accent)]/10 border-[var(--theme-accent)] text-white ring-1 ring-[var(--theme-accent)]"
                        : "bg-white/[0.03] border-white/10 hover:border-white/20 text-neutral-300"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">
                          {opt.name[lang]}
                        </span>
                        {opt.badge && (
                          <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-full uppercase ${
                            isSelected ? "bg-[var(--theme-accent)] text-black" : "bg-white/10 text-neutral-300"
                          }`}>
                            {opt.badge[lang]}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                        {opt.description[lang]}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className={`text-sm font-bold block ${isSelected ? "text-[var(--theme-accent)]" : "text-white"}`}>
                        {opt.priceLabel}
                      </span>
                      <div className={`w-5 h-5 rounded-full border mt-2 ml-auto flex items-center justify-center ${
                        isSelected ? "border-[var(--theme-accent)] bg-[var(--theme-accent)] text-black" : "border-neutral-600"
                      }`}>
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 2: Fitur Tambahan (Add-ons) */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-[var(--theme-accent)] text-black font-bold flex items-center justify-center text-[10px]">2</span>
                {lang === "id" ? "Fitur Tambahan (Opsional)" : "Optional Add-on Features"}
              </label>
              <span className="text-[11px] text-neutral-500">
                {lang === "id" ? "Bisa pilih lebih dari satu" : "Multiple selection allowed"}
              </span>
            </div>

            <div className="space-y-2">
              {addonOptions.map((addon) => {
                const isChecked = selectedAddons.includes(addon.id);
                return (
                  <div
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer select-none flex items-center justify-between gap-3 ${
                      isChecked
                        ? "bg-[var(--theme-accent)]/10 border-[var(--theme-accent)]/70 text-white"
                        : "bg-white/[0.02] border-white/10 hover:border-white/20 text-neutral-300"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-4 h-4 rounded border shrink-0 flex items-center justify-center ${
                        isChecked ? "bg-[var(--theme-accent)] border-[var(--theme-accent)] text-black" : "border-neutral-600"
                      }`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-medium text-white block">
                          {addon.name[lang]}
                        </span>
                        <span className="text-[11px] text-neutral-400 block truncate">
                          {addon.description[lang]}
                        </span>
                      </div>
                    </div>

                    <span className="text-xs font-mono font-semibold text-[var(--theme-accent)] shrink-0">
                      {addon.priceLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 3: Identitas Singkat Pemesan */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-[var(--theme-accent)] text-black font-bold flex items-center justify-center text-[10px]">3</span>
                {lang === "id" ? "Data Diri Singkat" : "Brief Contact Info"}
              </label>
              <span className="text-[11px] text-neutral-500">
                {lang === "id" ? "Agar pesan WA terformat rapi" : "For neat WhatsApp message"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] text-neutral-400 mb-1 block">
                  {lang === "id" ? "Nama Anda" : "Your Name"}
                </label>
                <input
                  type="text"
                  placeholder={lang === "id" ? "Contoh: Pak Hendra" : "e.g. Alex Johnson"}
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-[var(--theme-accent)] transition-colors"
                />
              </div>

              <div>
                <label className="text-[11px] text-neutral-400 mb-1 block">
                  {lang === "id" ? "Nama Usaha / Toko" : "Brand / Store Name"}
                </label>
                <input
                  type="text"
                  placeholder={lang === "id" ? "Contoh: Kopi Nusantara / Toko Berkah" : "e.g. Roastery Co."}
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-[var(--theme-accent)] transition-colors"
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="text-[11px] text-neutral-400 mb-1 block">
                {lang === "id" ? "Catatan / Kebutuhan Spesifik" : "Specific Requirements / Deadline"}
              </label>
              <textarea
                rows={2}
                placeholder={lang === "id" ? "Ceritakan singkat fitur yang diinginkan atau deadline pengerjaan..." : "Briefly describe target features or target launch date..."}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-[var(--theme-accent)] transition-colors resize-none"
              />
            </div>
          </div>

          {/* Jaminan Gemilang */}
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-3 text-xs text-neutral-400">
            <ShieldCheck className="w-5 h-5 text-[var(--theme-accent)] shrink-0" />
            <span>
              <strong>{lang === "id" ? "Garansi Bebas Bug 30 Hari:" : "30-Day Bug-Free Warranty:"}</strong>{" "}
              {lang === "id"
                ? "Seluruh sistem kami uji hingga tuntas. Source code & database 100% milik Anda."
                : "Every system is tested to production standard. 100% source code ownership."}
            </span>
          </div>
        </div>

        {/* Footer Bar: Total & Send WA */}
        <div className="p-5 border-t border-white/10 bg-[#0B0F1A] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono uppercase text-neutral-400 tracking-wider block">
              {lang === "id" ? "Estimasi Total Biaya" : "Total Estimated Cost"}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-bold text-[var(--theme-accent)] tracking-tight">
                {formatRupiah(grandTotal)}
              </span>
              {selectedService === "dedicated" && (
                <span className="text-xs text-neutral-400 font-mono">
                  {lang === "id" ? (addonsTotal > 0 ? " (bln 1, lalu Rp 4jt/bln)" : "/ bulan") : (addonsTotal > 0 ? " (mo 1, then IDR 4M/mo)" : "/ month")}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={handleSendWhatsapp}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[var(--theme-accent)] hover:bg-[#00F2C8] text-neutral-950 font-bold px-6 py-3 rounded-full text-xs sm:text-[13px] transition-all cursor-pointer shadow-lg shadow-[var(--theme-accent)]/20 select-none"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>{lang === "id" ? "Kirim Rincian ke WhatsApp" : "Send Breakdown to WhatsApp"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
