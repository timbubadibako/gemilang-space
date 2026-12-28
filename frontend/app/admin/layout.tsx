"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { AdminProvider } from "@/lib/admin-context";
import { CMSProvider } from "@/lib/cms-context";
import { GemilangMark } from "@/components/ui/GemilangLogo";
import { 
  LayoutDashboard, 
  Calculator, 
  Layers,
  Network,
  Palette, 
  ExternalLink,
  LogOut,
  FolderGit2,
  ChevronDown,
  ChevronRight,
  Users,
  Sliders,
  ImageIcon,
  Sparkles,
  MessageSquare,
  HelpCircle,
  FileText,
  Layout,
  Menu,
  X,
  Inbox,
  RefreshCw,
  ShieldCheck,
  Eye,
  EyeOff,
  Lock,
  ArrowLeft
} from "lucide-react";

export const CMS_SUBMENUS = [
  { id: "hero-card", label: "Hero Card & Highlight", icon: Sparkles },
  { id: "pricing-builder", label: "Pricing Builder", icon: Calculator },
  { id: "contact-config", label: "Form Kontak", icon: MessageSquare },
  { id: "hero-team", label: "Foto Tim Hero", icon: Users },
  { id: "bento-stats", label: "Metrik Angka Bento", icon: Sliders },
  { id: "works-slider", label: "Marquee Running", icon: ImageIcon },
  { id: "highlighted", label: "Highlighted Works", icon: Sparkles },
  { id: "testimonials", label: "Testimoni Mitra", icon: MessageSquare },
  { id: "faqs", label: "FAQ Tanya Jawab", icon: HelpCircle },
  { id: "blog", label: "Blogger Artikel", icon: FileText },
  { id: "footer", label: "Footer & Alamat", icon: Layout },
];

function AdminLayoutInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab") || "hero-team";

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [isSubmittingPin, setIsSubmittingPin] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isCmsOpen, setIsCmsOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [isRevalidating, setIsRevalidating] = useState(false);
  const [revalidateNotice, setRevalidateNotice] = useState<string | null>(null);

  const handleManualRevalidate = async () => {
    setIsRevalidating(true);
    setRevalidateNotice(null);
    try {
      const res = await fetch("/api/admin/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "revalidate" }),
      });
      if (res.ok) {
        setRevalidateNotice("Web diperbarui!");
        setTimeout(() => setRevalidateNotice(null), 2500);
      } else {
        setRevalidateNotice("Gagal update");
      }
    } catch {
      setRevalidateNotice("Gagal update");
    } finally {
      setIsRevalidating(false);
    }
  };

  // Check server-side session cookie on mount
  useEffect(() => {
    let isMounted = true;
    fetch("/api/admin/auth")
      .then((res) => res.json())
      .then((data) => {
        if (isMounted && data?.authenticated) {
          setIsAuthenticated(true);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (isMounted) setIsLoadingAuth(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinInput.trim() || isSubmittingPin) return;
    setErrorMsg("");
    setIsSubmittingPin(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinInput }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        setPinInput("");
      } else {
        setErrorMsg(data.message || "PIN akses tidak valid.");
      }
    } catch {
      setErrorMsg("Gagal menghubungi server autentikasi.");
    } finally {
      setIsSubmittingPin(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
    } catch {}
    setIsAuthenticated(false);
  };

  const isCmsActive = pathname.startsWith("/admin/cms-portfolio");

  if (isLoadingAuth) {
    return (
      <div className="min-h-screen bg-[#F8FAFB] flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div
        className="min-h-screen bg-[#F1F3F6] text-neutral-900 flex items-center justify-center p-5 selection:bg-[var(--theme-accent)] selection:text-[var(--theme-accent-text)]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(15,23,42,0.14) 1.5px, transparent 1.5px), radial-gradient(rgba(15,23,42,0.06) 1px, transparent 1px)",
          backgroundSize: "96px 96px, 32px 32px",
          backgroundPosition: "0 0, 16px 16px",
        }}
      >
        <div className="w-full max-w-[400px] bg-white border border-neutral-200/90 rounded-3xl p-7 sm:p-8 shadow-xl shadow-neutral-900/5">
          {/* Brand Header */}
          <div className="flex items-center gap-3.5 mb-7">
            <div className="w-11 h-11 rounded-2xl bg-neutral-950 flex items-center justify-center p-2 shrink-0">
              <GemilangMark color="var(--theme-accent)" className="w-full h-full" />
            </div>
            <div>
              <h1
                className="text-lg font-semibold lowercase tracking-[-0.02em] text-neutral-950 leading-tight"
                style={{ fontFamily: "var(--font-syne), 'Syne', sans-serif" }}
              >
                gemilang
              </h1>
              <p className="text-[11px] text-neutral-500 font-mono">
                PT Ruang Cipta Gemilang • Studio Hub
              </p>
            </div>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-pin-input"
                className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-neutral-600 font-bold mb-2"
              >
                <Lock className="w-3.5 h-3.5 text-neutral-400" />
                <span>PIN Akses Internal</span>
              </label>
              <div className="relative">
                <input
                  id="admin-pin-input"
                  type={showPin ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Masukkan PIN akses"
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    if (errorMsg) setErrorMsg("");
                  }}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl pl-4 pr-11 py-3 text-sm text-neutral-950 font-mono tracking-[0.2em] focus:outline-none focus:border-neutral-950 focus:bg-white transition-all font-semibold placeholder:tracking-normal placeholder:font-sans placeholder:font-normal placeholder:text-neutral-400"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPin((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-neutral-800 transition-colors cursor-pointer"
                  aria-label={showPin ? "Sembunyikan PIN" : "Tampilkan PIN"}
                >
                  {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {errorMsg && (
              <div className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={!pinInput.trim() || isSubmittingPin}
              className="w-full py-3 bg-neutral-950 hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-text)] disabled:opacity-50 disabled:pointer-events-none text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all shadow-xs cursor-pointer"
            >
              {isSubmittingPin ? "Memverifikasi..." : "Masuk Studio Hub"}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 hover:text-neutral-950 font-medium transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Web</span>
            </Link>
            <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
              Restricted Access
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AdminProvider>
      <div className="flex min-h-screen w-full bg-[#F8FAFB] text-zinc-900 font-sans selection:bg-[var(--theme-accent)] selection:text-[var(--theme-accent-text)]">
        
        {/* SIDEBAR */}
        <aside className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-zinc-200/80 bg-white flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          isMobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}>
          {/* Header Brand */}
          <div className="h-14 border-b border-zinc-100 px-4 flex items-center justify-between">
            <Link href="/admin" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-950 p-1.5">
                <GemilangMark color="var(--theme-accent)" className="w-full h-full" />
              </div>
              <div>
                <span
                  className="text-sm font-semibold lowercase tracking-[-0.02em] text-zinc-900 block leading-tight"
                  style={{ fontFamily: "var(--font-syne), 'Syne', sans-serif" }}
                >
                  gemilang
                </span>
                <span className="text-[10px] text-neutral-500 font-mono font-semibold block leading-none">
                  Studio Hub
                </span>
              </div>
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="lg:hidden text-zinc-400 hover:text-zinc-600 p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Items */}
          <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
            <div>
              <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400 mb-2 px-2.5">
                Menu Utama
              </p>
              <nav className="space-y-1">
                {/* 1. Ringkasan */}
                <Link
                  href="/admin"
                  className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold transition-all ${
                    pathname === "/admin"
                      ? "bg-zinc-900 text-white shadow-xs"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  }`}
                >
                  <LayoutDashboard className="h-4 w-4 shrink-0" />
                  <span>Ringkasan Studio</span>
                </Link>

                {/* 2. CMS Landing Page (Parent with Expandable 8 Submenus) */}
                <div>
                  <button
                    onClick={() => setIsCmsOpen(!isCmsOpen)}
                    className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-xs font-bold transition-all cursor-pointer ${
                      isCmsActive
                        ? "bg-neutral-100 text-neutral-950 font-bold border border-neutral-200/90"
                        : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Layers className={`h-4 w-4 shrink-0 ${isCmsActive ? "text-neutral-950" : ""}`} />
                      <span>CMS Landing Page</span>
                    </div>
                    {isCmsOpen ? (
                      <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
                    )}
                  </button>

                  {/* 8 SUBMENUS TREE */}
                  {isCmsOpen && (
                    <div className="ml-3 pl-3 border-l border-zinc-200 mt-1 space-y-0.5 py-1">
                      {CMS_SUBMENUS.map((sub) => {
                        const SubIcon = sub.icon;
                        const isSubActive = isCmsActive && currentTab === sub.id;
                        return (
                          <Link
                            key={sub.id}
                            href={`/admin/cms-portfolio?tab=${sub.id}`}
                            className={`w-full flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-all ${
                              isSubActive
                                ? "bg-zinc-900 text-white font-bold shadow-2xs"
                                : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                            }`}
                          >
                            <SubIcon className={`h-3.5 w-3.5 shrink-0 ${isSubActive ? "text-[var(--theme-accent)]" : "text-zinc-400"}`} />
                            <span className="truncate">{sub.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 2b. Leads Bisnis */}
                <Link
                  href="/admin/leads"
                  className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold transition-all ${
                    pathname === "/admin/leads"
                      ? "bg-zinc-900 text-white shadow-xs"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  }`}
                >
                  <Inbox className="h-4 w-4 shrink-0" />
                  <span>Leads Bisnis</span>
                </Link>

                {/* 3. Kalkulator & Tiket Margin */}
                <Link
                  href="/admin/tasks-calculator"
                  className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold transition-all ${
                    pathname === "/admin/tasks-calculator"
                      ? "bg-zinc-900 text-white shadow-xs"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  }`}
                >
                  <Calculator className="h-4 w-4 shrink-0" />
                  <span>Kalkulator &amp; Tiket</span>
                </Link>

                {/* 4. SOP, Legal PT & CI/CD */}
                <Link
                  href="/admin/company-ops"
                  className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold transition-all ${
                    pathname === "/admin/company-ops"
                      ? "bg-zinc-900 text-white shadow-xs"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  }`}
                >
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>SOP &amp; Legal PT</span>
                </Link>

                {/* 5. Peta Ops & Infra */}
                <Link
                  href="/admin/infra-ops"
                  className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold transition-all ${
                    pathname === "/admin/infra-ops"
                      ? "bg-zinc-900 text-white shadow-xs"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  }`}
                >
                  <Network className="h-4 w-4 shrink-0" />
                  <span>Peta Ops &amp; Infra</span>
                </Link>

                {/* 5. Settings Tema */}
                <Link
                  href="/admin/theme-settings"
                  className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold transition-all ${
                    pathname === "/admin/theme-settings"
                      ? "bg-zinc-900 text-white shadow-xs"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  }`}
                >
                  <Palette className="h-4 w-4 shrink-0" />
                  <span>Settings Tema</span>
                </Link>
              </nav>
            </div>
          </div>

          {/* User & Logout Footer */}
          <div className="border-t border-zinc-100 p-3 space-y-1">
            <Link
              href="/"
              target="_blank"
              className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-mono font-medium text-zinc-600 hover:bg-zinc-100 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
              <span>Lihat Web Live</span>
            </Link>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-mono font-bold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Keluar Sesi</span>
            </button>
          </div>
        </aside>

        {/* WORKSPACE AREA */}
        <div className="flex-1 min-w-0 flex flex-col min-h-screen">
          {/* TOPBAR */}
          <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-zinc-200/80 bg-white/90 px-4 sm:px-6 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden p-1.5 rounded-lg text-zinc-600 hover:bg-zinc-100 cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 font-bold uppercase tracking-wider">
                <span>Gemilang</span>
                <span className="text-zinc-300">/</span>
                <span className="text-zinc-900 font-black">
                  {pathname === "/admin" && "Ringkasan"}
                  {pathname.startsWith("/admin/cms-portfolio") && "CMS Landing Page"}
                  {pathname === "/admin/leads" && "Leads Bisnis"}
                  {pathname === "/admin/tasks-calculator" && "Kalkulator & Tiket"}
                  {pathname === "/admin/company-ops" && "SOP & Legal PT"}
                  {pathname === "/admin/infra-ops" && "Peta Ops & Infra"}
                  {pathname === "/admin/theme-settings" && "Settings Tema"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold text-neutral-700 border border-neutral-200 bg-neutral-100">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)]"></span>
                <span>Studio Active</span>
              </span>
              <button
                onClick={handleManualRevalidate}
                disabled={isRevalidating}
                className="inline-flex items-center gap-1.5 bg-[var(--theme-accent)] hover:opacity-90 disabled:opacity-60 text-[var(--theme-accent-text)] px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all shadow-xs cursor-pointer"
                title="Trigger On-Demand Revalidate cache halaman depan"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRevalidating ? "animate-spin" : ""}`} />
                <span>{revalidateNotice || (isRevalidating ? "Publishing..." : "Publish & Update")}</span>
              </button>
              <Link
                href="/"
                target="_blank"
                className="inline-flex items-center gap-1.5 bg-zinc-900 hover:bg-black text-white px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-colors shadow-xs"
              >
                <FolderGit2 className="w-3.5 h-3.5" />
                <span>Web Depan</span>
              </Link>
            </div>
          </header>

          {/* MAIN PAGE BODY */}
          <main className="flex-1 p-5 sm:p-7 max-w-6xl w-full mx-auto">
            {children}
          </main>
        </div>
      </div>
    </AdminProvider>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <CMSProvider>
      <Suspense fallback={<div className="min-h-screen bg-[#F8FAFB] flex items-center justify-center p-4">Memuat panel...</div>}>
        <AdminLayoutInner>{children}</AdminLayoutInner>
      </Suspense>
    </CMSProvider>
  );
}
