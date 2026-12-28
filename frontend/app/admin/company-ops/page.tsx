"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  BookOpen,
  FileText,
  GitBranch,
  Copy,
  Check,
  Download,
  Printer,
  Search,
  Calculator,
  CheckSquare,
  Square,
  ArrowUpRight,
  Terminal,
} from "lucide-react";
import {
  COMPANY_SOP_DOCS,
  COMPANY_TEMPLATES,
  FREELANCE_TIER_RULES,
  LEGAL_SETUP_CHECKLIST,
  REPO_KIT_FILES,
} from "@/data/company-ops-docs";

type OpsTab = "legal" | "sop" | "templates" | "cicd";

const CHECKLIST_STORAGE_KEY = "gemilang_legal_setup_checklist_v1";

function formatIDR(val: number): string {
  return "Rp " + Math.round(val).toLocaleString("id-ID");
}

function renderInlineMarkdown(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 rounded bg-neutral-100 border border-neutral-200 font-mono text-[11px] text-neutral-900"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-bold text-neutral-950">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function SimpleMarkdownView({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Code block
    if (line.trim().startsWith("```")) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      blocks.push(
        <pre
          key={`code-${i}`}
          className="bg-neutral-950 text-neutral-100 rounded-xl p-4 overflow-x-auto text-[11px] font-mono leading-relaxed my-3"
        >
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
      i++;
      continue;
    }

    // Markdown table
    if (line.trim().startsWith("|") && i + 1 < lines.length && lines[i + 1].trim().startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i]);
        i++;
      }
      const rows = tableLines
        .filter((r) => !/^\|[\s:|-]+\|$/.test(r.trim()))
        .map((r) =>
          r
            .trim()
            .replace(/^\|/, "")
            .replace(/\|$/, "")
            .split("|")
            .map((c) => c.trim())
        );

      if (rows.length > 0) {
        const [header, ...body] = rows;
        blocks.push(
          <div key={`tbl-${i}`} className="overflow-x-auto my-3 border border-neutral-200 rounded-xl">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-neutral-100/80 border-b border-neutral-200 text-[10px] font-mono uppercase text-neutral-600">
                  {header.map((cell, ci) => (
                    <th key={ci} className="py-2 px-3 font-bold">
                      {renderInlineMarkdown(cell)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {body.map((row, ri) => (
                  <tr key={ri} className="hover:bg-neutral-50/70">
                    {row.map((cell, ci) => (
                      <td key={ci} className="py-2 px-3 text-neutral-700 align-top">
                        {renderInlineMarkdown(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      continue;
    }

    if (line.startsWith("# ")) {
      blocks.push(
        <h2 key={i} className="text-lg font-black text-neutral-950 tracking-tight mt-2 mb-2">
          {renderInlineMarkdown(line.slice(2))}
        </h2>
      );
    } else if (line.startsWith("## ")) {
      blocks.push(
        <h3
          key={i}
          className="text-sm font-black text-neutral-900 uppercase tracking-wide mt-5 mb-2 pt-3 border-t border-neutral-100"
        >
          {renderInlineMarkdown(line.slice(3))}
        </h3>
      );
    } else if (line.startsWith("### ")) {
      blocks.push(
        <h4 key={i} className="text-xs font-bold text-neutral-900 mt-3 mb-1">
          {renderInlineMarkdown(line.slice(4))}
        </h4>
      );
    } else if (line.startsWith("> ")) {
      blocks.push(
        <blockquote
          key={i}
          className="border-l-3 border-[var(--theme-accent)] bg-neutral-50 px-3.5 py-2.5 rounded-r-xl text-xs text-neutral-700 my-2"
        >
          {renderInlineMarkdown(line.slice(2))}
        </blockquote>
      );
    } else if (/^\s*[-*]\s+\[[ xX]\]\s+/.test(line)) {
      const checked = /\[[xX]\]/.test(line);
      const text = line.replace(/^\s*[-*]\s+\[[ xX]\]\s+/, "");
      blocks.push(
        <div key={i} className="flex items-start gap-2 text-xs text-neutral-700 py-0.5 pl-1">
          <span
            className={`mt-0.5 inline-flex w-3.5 h-3.5 rounded border items-center justify-center shrink-0 ${
              checked
                ? "bg-neutral-900 border-neutral-900 text-white"
                : "border-neutral-300 bg-white"
            }`}
          >
            {checked && <Check className="w-2.5 h-2.5" />}
          </span>
          <span>{renderInlineMarkdown(text)}</span>
        </div>
      );
    } else if (/^\s*[-*]\s+/.test(line)) {
      blocks.push(
        <div key={i} className="flex items-start gap-2 text-xs text-neutral-700 py-0.5 pl-2">
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neutral-400 shrink-0" />
          <span>{renderInlineMarkdown(line.replace(/^\s*[-*]\s+/, ""))}</span>
        </div>
      );
    } else if (/^\s*\d+\.\s+/.test(line)) {
      const match = line.match(/^\s*(\d+\.)\s+(.*)$/);
      if (match) {
        blocks.push(
          <div key={i} className="flex items-start gap-2 text-xs text-neutral-700 py-0.5 pl-1">
            <span className="font-mono font-bold text-neutral-500 shrink-0">{match[1]}</span>
            <span>{renderInlineMarkdown(match[2])}</span>
          </div>
        );
      }
    } else if (line.trim() === "---") {
      blocks.push(<hr key={i} className="my-3 border-neutral-200/80" />);
    } else if (line.trim().length > 0) {
      blocks.push(
        <p key={i} className="text-xs text-neutral-700 leading-relaxed my-1.5">
          {renderInlineMarkdown(line)}
        </p>
      );
    }

    i++;
  }

  return <div className="space-y-0.5">{blocks}</div>;
}

export default function AdminCompanyOpsPage() {
  const [activeTab, setActiveTab] = useState<OpsTab>("legal");

  // Legal checklist state (persisted locally)
  const [checkedLegal, setCheckedLegal] = useState<Record<string, boolean>>({});
  const [monthlyRevenue, setMonthlyRevenue] = useState<number>(10000000);

  // SOP state
  const [sopQuery, setSopQuery] = useState("");
  const [selectedSopId, setSelectedSopId] = useState(COMPANY_SOP_DOCS[0].id);

  // Template generator state
  const [selectedTplId, setSelectedTplId] = useState(COMPANY_TEMPLATES[0].id);
  const [quickDirector, setQuickDirector] = useState("Seeva");
  const [quickClient, setQuickClient] = useState("");
  const [quickProject, setQuickProject] = useState("");
  const [quickPrice, setQuickPrice] = useState("");
  const [quickTicket, setQuickTicket] = useState("TCK-101");

  // Repo kit state
  const [selectedKitId, setSelectedKitId] = useState(REPO_KIT_FILES[0].id);

  // Copy feedback
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) setCheckedLegal(JSON.parse(saved) as Record<string, boolean>);
    } catch {
      // ignore storage read error
    }
  }, []);

  const toggleLegalItem = (id: string) => {
    setCheckedLegal((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage write error
      }
      return next;
    });
  };

  const completedLegalCount = LEGAL_SETUP_CHECKLIST.filter((item) => checkedLegal[item.id]).length;
  const legalPct = Math.round((completedLegalCount / LEGAL_SETUP_CHECKLIST.length) * 100);

  // PPh Final 0.5% & Cash Allocation
  const taxDue = Math.round(monthlyRevenue * 0.005);
  const maxDevBudget = Math.round(monthlyRevenue * 0.45);
  const opsBudget = Math.round(monthlyRevenue * 0.15);
  const studioCash = Math.max(0, monthlyRevenue - taxDue - maxDevBudget - opsBudget);

  // Filtered SOPs
  const filteredSops = useMemo(() => {
    const q = sopQuery.trim().toLowerCase();
    if (!q) return COMPANY_SOP_DOCS;
    return COMPANY_SOP_DOCS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q)
    );
  }, [sopQuery]);

  const activeSop =
    COMPANY_SOP_DOCS.find((s) => s.id === selectedSopId) || COMPANY_SOP_DOCS[0];
  const activeTemplate =
    COMPANY_TEMPLATES.find((t) => t.id === selectedTplId) || COMPANY_TEMPLATES[0];
  const activeKit =
    REPO_KIT_FILES.find((k) => k.id === selectedKitId) || REPO_KIT_FILES[0];

  // Quick-fill substitution for templates
  const filledTemplateContent = useMemo(() => {
    let out = activeTemplate.content;
    const today = new Date().toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    const numericPrice = Number(quickPrice.replace(/[^0-9]/g, "")) || 0;
    const halfPrice = Math.round(numericPrice / 2);

    out = out.replace(/\[Tanggal, Bulan, Tahun\]|\[DD Bulan YYYY\]/g, today);
    if (quickDirector.trim()) {
      out = out.replace(
        /\[Nama Lengkap Direktur\]|\[Nama Direktur\]|\[Nama Direktur \/ Lead\]/g,
        quickDirector.trim()
      );
    }
    if (quickClient.trim()) {
      out = out.replace(
        /\[Nama Klien \/ Nama Bisnis\]|\[Nama Bisnis \/ Klien\]|\[Nama Bisnis \/ Perusahaan Klien\]|\[Nama Bisnis \/ Perusahaan\]|\[Nama Klien \/ Bisnis\]|\[Nama Freelance\]/g,
        quickClient.trim()
      );
    }
    if (quickProject.trim()) {
      out = out.replace(
        /\[Nama Proyek\]|\[Nama Sistem \/ Website\]|\[Contoh: Sistem Kasir POS Offline-First & Website Toko\]/g,
        quickProject.trim()
      );
    }
    if (numericPrice > 0) {
      out = out.replace(/\[Nominal\]/g, numericPrice.toLocaleString("id-ID"));
      out = out.replace(/\[50% Nominal\]/g, halfPrice.toLocaleString("id-ID"));
    }
    if (quickTicket.trim()) {
      out = out.replace(/TCK-\[XXX\]/g, quickTicket.trim().toUpperCase());
    }
    return out;
  }, [activeTemplate, quickDirector, quickClient, quickProject, quickPrice, quickTicket]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  const handleDownload = (filename: string, content: string) => {
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrintTemplate = () => {
    const w = window.open("", "_blank", "width=900,height=750");
    if (!w) return;
    const escaped = filledTemplateContent
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    w.document.write(`<!doctype html>
<html>
<head>
  <title>${activeTemplate.title} — PT Ruang Cipta Gemilang</title>
  <style>
    body { font-family: ui-sans-serif, system-ui, -apple-system, sans-serif; color: #111827; max-width: 780px; margin: 32px auto; padding: 0 24px; line-height: 1.6; }
    .kop { border-bottom: 2px solid #111827; padding-bottom: 12px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: baseline; }
    .kop strong { font-size: 16px; letter-spacing: 0.04em; }
    .kop span { font-size: 11px; color: #52525b; font-family: monospace; }
    pre { white-space: pre-wrap; font-family: inherit; font-size: 13px; margin: 0; }
    @media print { body { margin: 0; } }
  </style>
</head>
<body>
  <div class="kop">
    <strong>PT RUANG CIPTA GEMILANG (gemilang)</strong>
    <span>Your tech friend • Kuningan & Cirebon</span>
  </div>
  <pre>${escaped}</pre>
  <script>window.onload = () => window.print();</script>
</body>
</html>`);
    w.document.close();
  };

  return (
    <div className="space-y-6">
      {/* HEADER BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-neutral-200/90 p-5 sm:p-6 rounded-2xl shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              PT RUANG CIPTA GEMILANG
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold tracking-wider uppercase bg-zinc-900 text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)]" />
              PT Perorangan • UMK 0,5%
            </span>
          </div>
          <h2 className="font-black text-2xl text-zinc-900 mt-1 tracking-tight">
            SOP, Legal PT &amp; CI/CD Guard
          </h2>
          <p className="text-xs font-medium text-zinc-500 mt-1">
            Pusat operasional studio: checklist pendirian PT, rate freelance per tiket, template kontrak siap cetak, &amp; code checker AI.
          </p>
        </div>

        <Link
          href="/admin/tasks-calculator"
          className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-black text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-all self-start sm:self-auto"
        >
          <Calculator className="w-3.5 h-3.5 text-[var(--theme-accent)]" />
          <span>Buka Kalkulator Margin</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 4 INTERACTIVE CONTROLLER CARDS (UI/UX PRO MAX) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <button
          type="button"
          onClick={() => setActiveTab("legal")}
          className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
            activeTab === "legal"
              ? "bg-neutral-950 text-white border-neutral-950 shadow-sm"
              : "bg-white text-neutral-900 border-neutral-200/90 hover:border-neutral-400"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${activeTab === "legal" ? "text-neutral-400" : "text-neutral-500"}`}>
              Legal &amp; Pajak PT
            </span>
            <ShieldCheck className={`w-4 h-4 ${activeTab === "legal" ? "text-[var(--theme-accent)]" : "text-neutral-500"}`} />
          </div>
          <div className="text-2xl font-black font-mono tabular-nums">
            {completedLegalCount}/{LEGAL_SETUP_CHECKLIST.length}
          </div>
          <div className={`text-[11px] mt-1 font-mono ${activeTab === "legal" ? "text-neutral-300" : "text-neutral-500"}`}>
            Progres pendirian ({legalPct}%) + Rate Card
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("sop")}
          className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
            activeTab === "sop"
              ? "bg-neutral-950 text-white border-neutral-950 shadow-sm"
              : "bg-white text-neutral-900 border-neutral-200/90 hover:border-neutral-400"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${activeTab === "sop" ? "text-neutral-400" : "text-neutral-500"}`}>
              SOP Operasional
            </span>
            <BookOpen className={`w-4 h-4 ${activeTab === "sop" ? "text-[var(--theme-accent)]" : "text-neutral-500"}`} />
          </div>
          <div className="text-2xl font-black font-mono tabular-nums">
            {COMPANY_SOP_DOCS.length} Dokumen
          </div>
          <div className={`text-[11px] mt-1 font-mono ${activeTab === "sop" ? "text-neutral-300" : "text-neutral-500"}`}>
            Sales, AI Guard, Handoff, Git &amp; Insiden
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("templates")}
          className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
            activeTab === "templates"
              ? "bg-neutral-950 text-white border-neutral-950 shadow-sm"
              : "bg-white text-neutral-900 border-neutral-200/90 hover:border-neutral-400"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${activeTab === "templates" ? "text-neutral-400" : "text-neutral-500"}`}>
              Template Legal
            </span>
            <FileText className={`w-4 h-4 ${activeTab === "templates" ? "text-[var(--theme-accent)]" : "text-neutral-500"}`} />
          </div>
          <div className="text-2xl font-black font-mono tabular-nums">
            {COMPANY_TEMPLATES.length} Template
          </div>
          <div className={`text-[11px] mt-1 font-mono ${activeTab === "templates" ? "text-neutral-300" : "text-neutral-500"}`}>
            Quick-Fill SPK, PKS, UAT, BAST &amp; Invoice
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("cicd")}
          className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
            activeTab === "cicd"
              ? "bg-neutral-950 text-white border-neutral-950 shadow-sm"
              : "bg-white text-neutral-900 border-neutral-200/90 hover:border-neutral-400"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${activeTab === "cicd" ? "text-neutral-400" : "text-neutral-500"}`}>
              CI/CD &amp; AI Guard
            </span>
            <GitBranch className={`w-4 h-4 ${activeTab === "cicd" ? "text-[var(--theme-accent)]" : "text-neutral-500"}`} />
          </div>
          <div className="text-2xl font-black font-mono tabular-nums">
            {REPO_KIT_FILES.length} File Kit
          </div>
          <div className={`text-[11px] mt-1 font-mono ${activeTab === "cicd" ? "text-neutral-300" : "text-neutral-500"}`}>
            AGENTS.md, ai-guard.mjs &amp; GitHub CI
          </div>
        </button>
      </div>

      {/* ================================================================= */}
      {/* TAB 1: LEGAL CHECKLIST + PPH 0.5% CALC + FREELANCE RATE CARD      */}
      {/* ================================================================= */}
      {activeTab === "legal" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* LEFT: Interactive Legal Checklist */}
            <div className="lg:col-span-7 bg-white border border-neutral-200/90 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                <div>
                  <h3 className="text-sm font-black text-neutral-950 uppercase tracking-wide">
                    Checklist Pendirian PT Perorangan
                  </h3>
                  <p className="text-[11px] text-neutral-500 mt-0.5">
                    Klik item untuk simpan progres (tersimpan di browser ini).
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-900 font-mono text-xs font-bold tabular-nums">
                  {legalPct}%
                </span>
              </div>

              <div className="w-full h-2 rounded-full bg-neutral-100 overflow-hidden">
                <div
                  className="h-full bg-[var(--theme-accent)] transition-all duration-300"
                  style={{ width: `${legalPct}%` }}
                />
              </div>

              <div className="divide-y divide-neutral-100">
                {LEGAL_SETUP_CHECKLIST.map((item) => {
                  const done = Boolean(checkedLegal[item.id]);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleLegalItem(item.id)}
                      className="w-full py-2.5 flex items-start gap-3 text-left hover:bg-neutral-50/80 px-2 rounded-lg transition cursor-pointer"
                    >
                      {done ? (
                        <CheckSquare className="w-4 h-4 text-neutral-950 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-mono font-bold uppercase text-neutral-400 block">
                          {item.phase}
                        </span>
                        <span
                          className={`text-xs font-medium ${
                            done ? "line-through text-neutral-400" : "text-neutral-800"
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT: PPh Final 0.5% & Cash Allocation Simulator */}
            <div className="lg:col-span-5 bg-white border border-neutral-200/90 rounded-2xl p-5 sm:p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="border-b border-neutral-100 pb-3">
                  <h3 className="text-sm font-black text-neutral-950 uppercase tracking-wide">
                    Simulasi Pajak 0,5% &amp; Pos Kas
                  </h3>
                  <p className="text-[11px] text-neutral-500 mt-0.5">
                    Cek kewajiban PPh Final UMKM bulanan &amp; jatah aman payout freelance.
                  </p>
                </div>

                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase text-neutral-500 mb-1.5">
                    Omzet Bruto Masuk Bulan Ini (Rp)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={500000}
                    value={monthlyRevenue}
                    onChange={(e) => setMonthlyRevenue(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-neutral-50 font-mono text-sm font-bold text-neutral-950 focus:outline-none focus:border-neutral-900 focus:bg-white tabular-nums"
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {[
                      { label: "Rp 0 (Nihil)", val: 0 },
                      { label: "Rp 5 Jt", val: 5000000 },
                      { label: "Rp 10 Jt", val: 10000000 },
                      { label: "Rp 25 Jt", val: 25000000 },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setMonthlyRevenue(preset.val)}
                        className="px-2.5 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-[11px] font-mono font-semibold text-neutral-700 cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Result Box */}
                <div className="rounded-xl bg-neutral-950 text-white p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase text-neutral-400">
                      PPh Final UMKM (0,5%)
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[var(--theme-accent)] text-[var(--theme-accent-text)] text-[10px] font-mono font-bold">
                      {monthlyRevenue === 0 ? "NIHIL — TIDAK SETOR" : "SETOR MAKS TGL 15"}
                    </span>
                  </div>
                  <div className="text-2xl font-black font-mono tabular-nums">
                    {formatIDR(taxDue)}
                  </div>
                  <p className="text-[11px] text-neutral-400 leading-relaxed">
                    {monthlyRevenue === 0
                      ? "Omzet Rp 0 = pajak Rp 0, tidak perlu buat kode billing. Tetap wajib lapor SPT Tahunan Badan (maks. 30 April)."
                      : "Jika klien PT sudah memotong PPh Final 0,5% (pakai Suket PP 55), tidak perlu bayar dobel."}
                  </p>
                </div>

                <div className="space-y-2 text-xs font-mono pt-1">
                  <div className="flex items-center justify-between py-1.5 border-b border-neutral-100">
                    <span className="text-neutral-500">Batas Maks. Payout Freelance (45%)</span>
                    <span className="font-bold text-neutral-900 tabular-nums">{formatIDR(maxDevBudget)}</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-neutral-100">
                    <span className="text-neutral-500">Pos Ops, AI Tools &amp; Cloud (15%)</span>
                    <span className="font-bold text-neutral-900 tabular-nums">{formatIDR(opsBudget)}</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5">
                    <span className="text-neutral-900 font-bold">Gaji Direktur &amp; Kas Cadangan PT</span>
                    <span className="font-black text-neutral-950 tabular-nums">{formatIDR(studioCash)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FREELANCE TIER RATE CARD TABLE */}
          <div className="bg-white border border-neutral-200/90 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-black text-neutral-950 uppercase tracking-wide">
                  Standar Rate Card Freelance Per Tiket (Outcome-Based)
                </h3>
                <p className="text-[11px] text-neutral-500 mt-0.5">
                  Bayar per deliverable lolos CI Gate &amp; Review — bukan per jam. Total dev payout maksimal 45% harga klien.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedSopId("05-freelance");
                  setActiveTab("sop");
                }}
                className="text-xs font-mono font-bold text-neutral-700 hover:text-neutral-950 underline cursor-pointer self-start"
              >
                Baca SOP-GMG-05 Lengkap →
              </button>
            </div>

            <div className="overflow-x-auto border border-neutral-200 rounded-xl">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-neutral-100/80 border-b border-neutral-200 text-[10px] font-mono uppercase text-neutral-500 font-bold">
                    <th className="py-2.5 px-3">Tier</th>
                    <th className="py-2.5 px-3">Bobot</th>
                    <th className="py-2.5 px-3">Kategori &amp; Contoh Deliverable</th>
                    <th className="py-2.5 px-3 text-right">Rentang Payout</th>
                    <th className="py-2.5 px-3">SLA</th>
                    <th className="py-2.5 px-3">Skema Cair</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {FREELANCE_TIER_RULES.map((r) => (
                    <tr key={r.tier} className="hover:bg-neutral-50/70">
                      <td className="py-3 px-3">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-neutral-950 text-[var(--theme-accent)] font-mono font-black text-xs">
                          {r.tier}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-mono font-bold text-neutral-800 whitespace-nowrap">
                        {r.points}
                      </td>
                      <td className="py-3 px-3">
                        <div className="font-bold text-neutral-950">{r.category}</div>
                        <div className="text-[11px] text-neutral-500 mt-0.5">{r.examples}</div>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-black text-neutral-950 whitespace-nowrap tabular-nums">
                        {formatIDR(r.minPayout)} – {formatIDR(r.maxPayout)}
                      </td>
                      <td className="py-3 px-3 font-mono text-neutral-700 whitespace-nowrap">
                        {r.sla}
                      </td>
                      <td className="py-3 px-3">
                        <span className="inline-block px-2 py-0.5 rounded-full bg-neutral-100 border border-neutral-200 font-mono text-[10px] font-bold text-neutral-800 whitespace-nowrap">
                          {r.payoutScheme}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: SOP VIEWER (00-08)                                         */}
      {/* ================================================================= */}
      {activeTab === "sop" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Sidebar list */}
          <div className="lg:col-span-4 bg-white border border-neutral-200/90 rounded-2xl p-4 space-y-3 h-fit">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={sopQuery}
                onChange={(e) => setSopQuery(e.target.value)}
                placeholder="Cari SOP (mis. AI, revisi, pajak)..."
                className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-neutral-200 bg-neutral-50 focus:outline-none focus:border-neutral-900 focus:bg-white"
              />
            </div>

            <div className="space-y-1.5 max-h-[600px] overflow-y-auto pr-1">
              {filteredSops.map((sop) => {
                const active = sop.id === activeSop.id;
                return (
                  <button
                    key={sop.id}
                    type="button"
                    onClick={() => setSelectedSopId(sop.id)}
                    className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                      active
                        ? "bg-neutral-950 text-white border-neutral-950"
                        : "bg-white text-neutral-800 border-neutral-200/70 hover:bg-neutral-50"
                    }`}
                  >
                    <span
                      className={`text-[10px] font-mono font-bold uppercase ${
                        active ? "text-[var(--theme-accent)]" : "text-neutral-400"
                      }`}
                    >
                      {sop.code}
                    </span>
                    <div className="text-xs font-bold mt-0.5 leading-snug">{sop.title}</div>
                    <div
                      className={`text-[11px] mt-1 line-clamp-2 ${
                        active ? "text-neutral-300" : "text-neutral-500"
                      }`}
                    >
                      {sop.summary}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Document content */}
          <div className="lg:col-span-8 bg-white border border-neutral-200/90 rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 pb-4">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-neutral-500">
                  {activeSop.code} • ops/company/{activeSop.file}
                </span>
                <h3 className="text-base font-black text-neutral-950 mt-0.5">
                  {activeSop.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(`sop-${activeSop.id}`, activeSop.content)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-xs font-bold cursor-pointer"
                >
                  {copiedKey === `sop-${activeSop.id}` ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Salin MD
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload(activeSop.file, activeSop.content)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-950 hover:bg-black text-white text-xs font-bold cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Unduh
                </button>
              </div>
            </div>

            <div className="max-h-[680px] overflow-y-auto pr-2">
              <SimpleMarkdownView content={activeSop.content} />
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 3: QUICK-FILL LEGAL & HANDOFF TEMPLATES                       */}
      {/* ================================================================= */}
      {activeTab === "templates" && (
        <div className="space-y-5">
          {/* Quick-Fill Bar */}
          <div className="bg-white border border-neutral-200/90 rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wide text-neutral-900">
                Quick-Fill Variabel Template (Auto-Replace Live)
              </span>
              <span className="text-[11px] font-mono text-neutral-400">
                Tanggal &amp; DP 50% terhitung otomatis
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <input
                type="text"
                value={quickDirector}
                onChange={(e) => setQuickDirector(e.target.value)}
                placeholder="Nama Direktur"
                className="px-3 py-2 text-xs rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:border-neutral-900 focus:outline-none"
              />
              <input
                type="text"
                value={quickClient}
                onChange={(e) => setQuickClient(e.target.value)}
                placeholder="Nama Klien / Freelance"
                className="px-3 py-2 text-xs rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:border-neutral-900 focus:outline-none"
              />
              <input
                type="text"
                value={quickProject}
                onChange={(e) => setQuickProject(e.target.value)}
                placeholder="Nama Proyek / Sistem"
                className="px-3 py-2 text-xs rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:border-neutral-900 focus:outline-none"
              />
              <input
                type="text"
                value={quickPrice}
                onChange={(e) => setQuickPrice(e.target.value)}
                placeholder="Nilai Proyek (mis. 5000000)"
                className="px-3 py-2 text-xs rounded-xl border border-neutral-200 bg-neutral-50 font-mono focus:bg-white focus:border-neutral-900 focus:outline-none"
              />
              <input
                type="text"
                value={quickTicket}
                onChange={(e) => setQuickTicket(e.target.value)}
                placeholder="Kode Tiket (TCK-101)"
                className="px-3 py-2 text-xs rounded-xl border border-neutral-200 bg-neutral-50 font-mono focus:bg-white focus:border-neutral-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Template selector */}
            <div className="lg:col-span-4 bg-white border border-neutral-200/90 rounded-2xl p-4 space-y-1.5 h-fit">
              {COMPANY_TEMPLATES.map((tpl) => {
                const active = tpl.id === activeTemplate.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setSelectedTplId(tpl.id)}
                    className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                      active
                        ? "bg-neutral-950 text-white border-neutral-950"
                        : "bg-white text-neutral-800 border-neutral-200/70 hover:bg-neutral-50"
                    }`}
                  >
                    <span
                      className={`inline-block text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${
                        active
                          ? "bg-[var(--theme-accent)] text-[var(--theme-accent-text)]"
                          : "bg-neutral-100 text-neutral-600"
                      }`}
                    >
                      {tpl.badge}
                    </span>
                    <div className="text-xs font-bold mt-1">{tpl.title}</div>
                    <div
                      className={`text-[10px] font-mono mt-0.5 ${
                        active ? "text-neutral-400" : "text-neutral-400"
                      }`}
                    >
                      {tpl.filename}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Template preview & actions */}
            <div className="lg:col-span-8 bg-white border border-neutral-200/90 rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 pb-4">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-neutral-500">
                    {activeTemplate.badge} • {activeTemplate.filename}
                  </span>
                  <h3 className="text-base font-black text-neutral-950 mt-0.5">
                    {activeTemplate.title}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(`tpl-${activeTemplate.id}`, filledTemplateContent)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-xs font-bold cursor-pointer"
                  >
                    {copiedKey === `tpl-${activeTemplate.id}` ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Salin
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload(activeTemplate.filename, filledTemplateContent)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-xs font-bold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" /> .md
                  </button>
                  <button
                    type="button"
                    onClick={handlePrintTemplate}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[var(--theme-accent)] hover:opacity-90 text-[var(--theme-accent-text)] text-xs font-bold cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" /> Cetak / PDF
                  </button>
                </div>
              </div>

              <div className="max-h-[650px] overflow-y-auto pr-2">
                <SimpleMarkdownView content={filledTemplateContent} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 4: CI/CD & AI CODE CHECKER REPO KIT                           */}
      {/* ================================================================= */}
      {activeTab === "cicd" && (
        <div className="space-y-5">
          {/* Quick install strip */}
          <div className="bg-neutral-950 text-white rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase text-[var(--theme-accent)]">
                <Terminal className="w-3.5 h-3.5" />
                Setup 30 Detik Untuk Setiap Repo Baru
              </div>
              <p className="text-xs text-neutral-300">
                Salin folder <code className="text-white font-mono">ops/company/repo-kit/</code> ke root repo proyek, lalu aktifkan local git hooks (zero Husky):
              </p>
              <code className="block text-[11px] font-mono text-neutral-100 bg-white/10 px-3 py-2 rounded-lg mt-2">
                git config core.hooksPath .githooks &amp;&amp; node scripts/ai-guard.mjs
              </code>
            </div>
            <button
              type="button"
              onClick={() =>
                handleCopy(
                  "setup-cmd",
                  "git config core.hooksPath .githooks && node scripts/ai-guard.mjs"
                )
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--theme-accent)] text-[var(--theme-accent-text)] text-xs font-bold shrink-0 cursor-pointer self-start md:self-center"
            >
              {copiedKey === "setup-cmd" ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Command Tersalin
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Salin Command
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-4 bg-white border border-neutral-200/90 rounded-2xl p-4 space-y-1.5 h-fit">
              {REPO_KIT_FILES.map((kit) => {
                const active = kit.id === activeKit.id;
                return (
                  <button
                    key={kit.id}
                    type="button"
                    onClick={() => setSelectedKitId(kit.id)}
                    className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                      active
                        ? "bg-neutral-950 text-white border-neutral-950"
                        : "bg-white text-neutral-800 border-neutral-200/70 hover:bg-neutral-50"
                    }`}
                  >
                    <div
                      className={`text-xs font-mono font-bold ${
                        active ? "text-[var(--theme-accent)]" : "text-neutral-950"
                      }`}
                    >
                      {kit.path}
                    </div>
                    <div
                      className={`text-[11px] mt-1 leading-snug ${
                        active ? "text-neutral-300" : "text-neutral-500"
                      }`}
                    >
                      {kit.desc}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 bg-white border border-neutral-200/90 rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 pb-4">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-neutral-500">
                    ops/company/{activeKit.file}
                  </span>
                  <h3 className="text-sm font-mono font-black text-neutral-950 mt-0.5">
                    {activeKit.path}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(`kit-${activeKit.id}`, activeKit.content)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-xs font-bold cursor-pointer"
                  >
                    {copiedKey === `kit-${activeKit.id}` ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Salin File
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleDownload(activeKit.path.split("/").pop() || activeKit.id, activeKit.content)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-950 hover:bg-black text-white text-xs font-bold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" /> Unduh
                  </button>
                </div>
              </div>

              <pre className="bg-neutral-950 text-neutral-100 rounded-xl p-4 overflow-x-auto max-h-[620px] text-[11px] font-mono leading-relaxed">
                <code>{activeKit.content}</code>
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
