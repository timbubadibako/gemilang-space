"use client";

import React, { useState } from "react";
import { Plus, ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";
import { useCMS } from "@/lib/cms-context";

interface FAQSectionProps {
  lang: "id" | "en";
  whatsappNumber?: string;
}

interface FAQItem {
  question: { id: string; en: string };
  answer: { id: string; en: string };
}

const faqData: FAQItem[] = [
  {
    question: {
      id: "Apa saja yang saya dapatkan di Paket Starter UMKM Rp 1.500.000?",
      en: "What do I get in the IDR 1.5M Starter MSME package?",
    },
    answer: {
      id: "Anda mendapatkan website profesional yang responsif (rapi di HP, tablet, laptop), etalase/katalog produk, integrasi tombol order langsung ke nomor WhatsApp, setup domain & hosting berkecepatan tinggi, serta garansi bug-free resmi 30 hari. Sistem siap pakai dalam 3-5 hari kerja.",
      en: "You receive a responsive website, product catalog showcase, direct WhatsApp order checkout, fast domain & hosting configuration, and a 30-day bug-free warranty. Ready in 3-5 business days.",
    },
  },
  {
    question: {
      id: "Bagaimana cara kerja Sistem Kasir (POS) Rp 3.500.000?",
      en: "How does the IDR 3.5M POS & Cashier System work?",
    },
    answer: {
      id: "Sistem kasir kami dapat dioperasikan di tablet, laptop, maupun HP. Mendukung scan barcode produk, cetak nota struk printer thermal (Bluetooth & USB), rekap stok barang otomatis, pembagian hak akses kasir vs owner, dan laporan laba-rugi realtime. Tim kami berikan panduan penggunaan hingga karyawan Anda mahir.",
      en: "Our POS runs on tablets, laptops, and mobile phones. Supports barcode scanning, thermal receipt printing, automated inventory ledger, cashier permissions, and realtime P&L reports.",
    },
  },
  {
    question: {
      id: "Apa itu Tim Remote Developer Bulanan Rp 4.000.000 / bulan?",
      en: "What is the IDR 4M/mo Dedicated Tech Squad model?",
    },
    answer: {
      id: "Ini adalah solusi sewa tim engineer profesional bulanan. Anda memiliki tim IT sendiri tanpa beban rekrutmen kantor, gaji bulanan puluhan juta, atau THR. Anda bebas mengajukan permintaan fitur baru, otomasi WhatsApp, integrasi AI, perbaikan sistem, dan maintenance server 24/7. Fleksibel: bisa jeda (pause) atau stop kapan saja.",
      en: "Hire an on-demand senior engineering squad on a monthly retainer. No recruitment overhead, no full-time payroll burden. Submit unlimited feature backlogs, automation requests, and server upkeep.",
    },
  },
  {
    question: {
      id: "Apakah source code dan database 100% menjadi milik saya?",
      en: "Do I retain 100% ownership of source code and data?",
    },
    answer: {
      id: "Ya, mutlak 100% milik Anda. Kami tidak mengunci (vendor lock-in) bisnis Anda. Seluruh source code, kredensial domain, dan akses database akan diserahterimakan secara transparan dan terdokumentasi rapi.",
      en: "Yes, 100% absolute ownership. No proprietary vendor lock-in. All codebase, credentials, and databases are formally handed over to your ownership.",
    },
  },
  {
    question: {
      id: "Apakah ada garansi jika sistem mengalami error setelah serah terima?",
      en: "Is there a warranty if bugs appear post-launch?",
    },
    answer: {
      id: "Ya, setiap proyek Gemilang Space dilindungi Garansi Resmi 30 Hari Bug-Free penuh sejak tanggal serah terima & live deploy.\n\nCakupan garansi gratis 100% meliputi:\n1. Perbaikan bug fungsi dan alur sistem yang tidak sesuai spesifikasi awal.\n2. Penanganan broken links, kegagalan request database, atau kendala payment gateway.\n3. Koreksi glitch tampilan visual pada ponsel, tablet, dan desktop.\n4. Bantuan troubleshooting konfigurasi domain & cloud hosting.\n\nPenanganan prioritas: Laporan bug diproses maksimal dalam 1x24 jam kerja tanpa biaya tambahan apapun.",
      en: "Yes, every project includes an official 30-Day Bug-Free Warranty starting from live deployment and formal handover.\n\n100% Free Coverage includes:\n1. Functional fixes for any logic discrepancy from initial specifications.\n2. Resolution of broken links, database errors, or payment gateway issues.\n3. Visual layout glitch corrections across mobile, tablet, and desktop viewports.\n4. Troubleshooting support for cloud server and domain configuration.\n\nPriority response: Bug reports are addressed within 1x24 business hours at zero extra charge.",
    },
  },
  {
    question: {
      id: "Bagaimana alur pembayaran dan mulainya proyek?",
      en: "What is the payment flow and kickoff timeline?",
    },
    answer: {
      id: "Alur sangat sederhana: Konsultasi kebutuhan via WhatsApp → kami kirimkan invoice & rincian pengerjaan → DP 50% untuk mulai pengerjaan → demo & review sistem → pelunasan 50% dan serah terima penuh.",
      en: "Simple transparent flow: Consult requirements via WhatsApp → receive scope invoice → 50% deposit kickoff → prototype review → 50% final balance and formal handover.",
    },
  },
];

export function FAQSection({
  lang,
  whatsappNumber = "6285722045801",
}: FAQSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const { cms } = useCMS();
  const faqs = cms.faqs && cms.faqs.length > 0 ? cms.faqs : faqData;

  const toggle = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    lang === "id"
      ? "Halo Gemilang Space, saya ingin bertanya lebih lanjut mengenai paket sistem digital."
      : "Hello Gemilang Space, I have questions regarding your digital packages."
  )}`;

  return (
    <section
      id="faq"
      className="relative w-full bg-[#F4F4F6] text-neutral-950 py-20 sm:py-28 lg:py-32 z-30 transition-colors"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          
          {/* ============================================================ */}
          {/* LEFT COLUMN: Header at Top & Contact Box at Bottom Corner    */}
          {/* ============================================================ */}
          <div className="lg:col-span-4 self-stretch flex flex-col justify-between gap-8">
            {/* Top Area: Title, Friendly Copy, and Primary Button */}
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-xs sm:text-[13px] font-mono font-semibold tracking-[0.12em] text-neutral-600 uppercase">
                  FAQ
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.04em] text-neutral-950 leading-[1.12] mt-3">
                  {lang === "id" ? (
                    <>
                      Yang sering
                      <br />
                      ditanyain
                    </>
                  ) : (
                    <>
                      Common
                      <br />
                      Questions
                    </>
                  )}
                </h2>
                <p className="text-neutral-600 text-sm leading-relaxed mt-4 max-w-sm">
                  {lang === "id"
                    ? "Masih bingung soal biaya, alur kerja, atau garansi? Cek jawaban singkatnya di sini, atau langsung ngobrol santai sama kami."
                    : "Wondering about pricing, workflow, or warranty? Browse quick answers here, or just drop us a message."}
                </p>
              </div>

              <div className="pt-1">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[var(--theme-accent)] text-[var(--theme-accent-text)] hover:brightness-105 rounded-full px-6 h-11 transition-all text-sm font-semibold shadow-sm cursor-pointer"
                >
                  <span>{lang === "id" ? "Ngobrol Langsung" : "Chat With Us"}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Single Clean 30-Day Bug-Free Warranty Card */}
            <div className="p-6 rounded-2xl bg-white border border-neutral-200/90 shadow-xs flex flex-col gap-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[var(--theme-accent)]/15 text-neutral-900 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-900">
                  {lang === "id" ? "Garansi Resmi 30 Hari" : "30-Day Official Warranty"}
                </span>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed">
                {lang === "id"
                  ? "Tenang aja, kalau ada bug atau tampilan meleset dalam 30 hari setelah rilis, langsung kami beresin gratis tanpa biaya tambahan."
                  : "Zero risk. Any bug or layout glitch within 30 days after launch is fixed fast at zero extra cost."}
              </p>
            </div>
          </div>

          {/* ============================================================ */}
          {/* RIGHT COLUMN: FAQ ACCORDION LIST                              */}
          {/* ============================================================ */}
          <div className="lg:col-span-8 flex flex-col divide-y divide-neutral-200/80 border-t border-b border-neutral-200/80">
            {faqs.map((item, idx) => {
              const isOpen = openIdx === idx;

              return (
                <div key={idx} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full py-6 sm:py-7 flex items-center justify-between text-left cursor-pointer group select-none transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base sm:text-lg lg:text-[19px] font-bold text-neutral-950 group-hover:text-neutral-700 transition-colors pr-6">
                      {item.question[lang]}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-[var(--theme-accent)] text-[var(--theme-accent-text)]"
                          : "bg-neutral-200/70 text-neutral-800 group-hover:bg-neutral-300/70"
                      }`}
                    >
                      <Plus
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      />
                    </div>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 pb-6 sm:pb-7"
                        : "grid-rows-[0fr] opacity-0 pb-0 pointer-events-none"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 font-normal max-w-2xl whitespace-pre-line">
                        {item.answer[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
