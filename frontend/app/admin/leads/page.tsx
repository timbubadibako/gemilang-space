"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  MessageCircle,
  Mail,
  Trash2,
  X,
  Plus,
  Building2,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import type { BusinessLeadRow, LeadSource, LeadStatus } from "@/lib/supabase";

const STATUS_META: Record<
  LeadStatus,
  { label: string; badgeClass: string; dotColor: string }
> = {
  new: {
    label: "Baru",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200",
    dotColor: "bg-sky-500",
  },
  contacted: {
    label: "Dihubungi",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    dotColor: "bg-amber-500",
  },
  proposal: {
    label: "Proposal",
    badgeClass: "bg-violet-50 text-violet-700 border-violet-200",
    dotColor: "bg-violet-500",
  },
  won: {
    label: "Deal / Won",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dotColor: "bg-emerald-500",
  },
  lost: {
    label: "Batal / Lost",
    badgeClass: "bg-zinc-100 text-zinc-600 border-zinc-200",
    dotColor: "bg-zinc-400",
  },
};

const SOURCE_LABELS: Record<LeadSource, string> = {
  contact_form: "Form Kontak",
  estimator_drawer: "Estimator Harga",
  manual: "Input Manual",
};

function formatWaLink(raw?: string | null): string | null {
  if (!raw) return null;
  const digits = raw.replace(/\D/g, "");
  if (!digits) return null;
  const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  return `https://wa.me/${normalized}`;
}

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<BusinessLeadRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<LeadStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLead, setSelectedLead] = useState<BusinessLeadRow | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newLead, setNewLead] = useState({
    name: "",
    whatsapp: "",
    email: "",
    company: "",
    service_interest: "",
    budget_estimate: "",
    message: "",
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const fetchLeads = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/leads");
      const json = await res.json();
      if (!res.ok || !json.success) {
        setErrorMsg(json?.error?.message || "Gagal memuat data leads.");
      } else {
        setLeads(json.data || []);
      }
    } catch {
      setErrorMsg("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const counts = useMemo(() => {
    const map: Record<LeadStatus | "all", number> = {
      all: leads.length,
      new: 0,
      contacted: 0,
      proposal: 0,
      won: 0,
      lost: 0,
    };
    for (const l of leads) {
      map[l.status] = (map[l.status] || 0) + 1;
    }
    return map;
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((l) => {
      if (statusFilter !== "all" && l.status !== statusFilter) return false;
      if (!q) return true;
      return (
        l.name.toLowerCase().includes(q) ||
        (l.company || "").toLowerCase().includes(q) ||
        (l.email || "").toLowerCase().includes(q) ||
        (l.whatsapp || "").toLowerCase().includes(q) ||
        (l.service_interest || "").toLowerCase().includes(q)
      );
    });
  }, [leads, statusFilter, searchQuery]);

  const handleUpdateLead = async (
    id: string,
    updates: Partial<Pick<BusinessLeadRow, "status" | "notes">>
  ) => {
    setSavingId(id);
    // Optimistic update
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, ...updates } : l)));
    if (selectedLead?.id === id) {
      setSelectedLead((prev) => (prev ? { ...prev, ...updates } : null));
    }

    try {
      const res = await fetch("/api/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...updates }),
      });
      if (res.ok) {
        showToast("Lead diperbarui.");
      } else {
        fetchLeads();
      }
    } catch {
      fetchLeads();
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!confirm("Hapus lead ini secara permanen?")) return;
    setLeads((prev) => prev.filter((l) => l.id !== id));
    if (selectedLead?.id === id) setSelectedLead(null);

    try {
      const res = await fetch(`/api/leads?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        showToast("Lead dihapus.");
      } else {
        fetchLeads();
      }
    } catch {
      fetchLeads();
    }
  };

  const handleCreateManualLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLead.name.trim()) return;
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newLead, source: "manual" }),
      });
      const json = await res.json();
      if (res.ok && json.success && json.data) {
        setLeads((prev) => [json.data, ...prev]);
        setNewLead({
          name: "",
          whatsapp: "",
          email: "",
          company: "",
          service_interest: "",
          budget_estimate: "",
          message: "",
        });
        setIsAddOpen(false);
        showToast("Lead manual ditambahkan.");
      } else {
        alert(json?.error?.message || "Gagal menambah lead.");
      }
    } catch {
      alert("Gagal menghubungi server.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">
            Leads & Prospek Bisnis
          </h1>
          <p className="text-sm text-zinc-500 mt-0.5">
            Semua inquiry dari Form Kontak, Estimator Harga, dan input manual.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchLeads}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-xl border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <button
            onClick={() => setIsAddOpen(true)}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl bg-zinc-900 text-white hover:bg-zinc-800 transition"
          >
            <Plus className="w-3.5 h-3.5" />
            Tambah Lead
          </button>
        </div>
      </div>

      {/* KPI Filter Cards (Active Controllers) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {(
          [
            { key: "all", label: "Total Leads", value: counts.all },
            { key: "new", label: "Baru Masuk", value: counts.new },
            { key: "contacted", label: "Dihubungi", value: counts.contacted },
            { key: "proposal", label: "Proposal", value: counts.proposal },
            { key: "won", label: "Deal / Won", value: counts.won },
          ] as const
        ).map((card) => {
          const active = statusFilter === card.key;
          return (
            <button
              key={card.key}
              onClick={() => setStatusFilter(card.key)}
              className={`text-left p-4 rounded-2xl border transition ${
                active
                  ? "bg-zinc-900 text-white border-zinc-900 shadow-sm"
                  : "bg-white text-zinc-900 border-zinc-200/80 hover:border-zinc-300"
              }`}
            >
              <div
                className={`text-xs font-medium ${
                  active ? "text-zinc-300" : "text-zinc-500"
                }`}
              >
                {card.label}
              </div>
              <div className="text-2xl font-bold tabular-nums mt-1">
                {card.value}
              </div>
            </button>
          );
        })}
      </div>

      {/* Search & Table Container */}
      <div className="bg-white border border-zinc-200/80 rounded-2xl overflow-hidden">
        <div className="p-3.5 border-b border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama, perusahaan, WA, email, layanan..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/30"
            />
          </div>
          <div className="text-xs text-zinc-500 tabular-nums">
            Menampilkan <strong className="text-zinc-800">{filteredLeads.length}</strong> dari{" "}
            {leads.length} lead
          </div>
        </div>

        {errorMsg ? (
          <div className="p-8 text-center text-sm text-red-600">{errorMsg}</div>
        ) : loading ? (
          <div className="p-8 text-center text-sm text-zinc-500">Memuat data leads...</div>
        ) : filteredLeads.length === 0 ? (
          <div className="p-10 text-center text-sm text-zinc-500">
            Belum ada lead pada filter ini.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-100 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 bg-zinc-50/70">
                  <th className="py-2.5 px-4">Klien</th>
                  <th className="py-2.5 px-4">Layanan & Estimasi</th>
                  <th className="py-2.5 px-4">Sumber</th>
                  <th className="py-2.5 px-4">Status</th>
                  <th className="py-2.5 px-4">Tanggal</th>
                  <th className="py-2.5 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-sm">
                {filteredLeads.map((lead) => {
                  const meta = STATUS_META[lead.status];
                  const waHref = formatWaLink(lead.whatsapp);
                  return (
                    <tr
                      key={lead.id}
                      onClick={() => {
                        setSelectedLead(lead);
                        setNotesDraft(lead.notes || "");
                      }}
                      className="hover:bg-zinc-50/80 cursor-pointer transition"
                    >
                      <td className="py-3 px-4">
                        <div className="font-semibold text-zinc-900">{lead.name}</div>
                        <div className="text-xs text-zinc-500">
                          {lead.company || lead.whatsapp || lead.email || "-"}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-zinc-800 font-medium">
                          {lead.service_interest || "Konsultasi Umum"}
                        </div>
                        {lead.budget_estimate && (
                          <div className="text-xs text-zinc-500 tabular-nums">
                            {lead.budget_estimate}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-xs text-zinc-600">
                          {SOURCE_LABELS[lead.source]}
                        </span>
                      </td>
                      <td
                        className="py-3 px-4"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <select
                          value={lead.status}
                          disabled={savingId === lead.id}
                          onChange={(e) =>
                            handleUpdateLead(lead.id, {
                              status: e.target.value as LeadStatus,
                            })
                          }
                          className={`text-xs font-semibold px-2.5 py-1 rounded-lg border cursor-pointer focus:outline-none ${meta.badgeClass}`}
                        >
                          {(Object.keys(STATUS_META) as LeadStatus[]).map((st) => (
                            <option key={st} value={st}>
                              {STATUS_META[st].label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3 px-4 text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                        {new Date(lead.created_at).toLocaleDateString("id-ID", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>
                      <td
                        className="py-3 px-4 text-right whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="inline-flex items-center gap-1.5">
                          {waHref && (
                            <a
                              href={waHref}
                              target="_blank"
                              rel="noreferrer"
                              title="Chat WhatsApp"
                              className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 transition"
                            >
                              <MessageCircle className="w-4 h-4" />
                            </a>
                          )}
                          <button
                            onClick={() => handleDeleteLead(lead.id)}
                            title="Hapus Lead"
                            className="p-1.5 rounded-lg text-zinc-400 hover:text-red-600 hover:bg-red-50 transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Slide-over Detail Drawer */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/30 backdrop-blur-[1px]">
          <div className="w-full max-w-md bg-white h-full shadow-2xl border-l border-zinc-200 flex flex-col">
            <div className="p-5 border-b border-zinc-100 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-zinc-900">{selectedLead.name}</h2>
                <p className="text-xs text-zinc-500">
                  {SOURCE_LABELS[selectedLead.source]}
                </p>
              </div>
              <button
                onClick={() => setSelectedLead(null)}
                className="p-2 rounded-xl hover:bg-zinc-100 text-zinc-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 flex-1 overflow-y-auto space-y-5 text-sm">
              <div className="grid grid-cols-2 gap-3">
                {selectedLead.company && (
                  <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-100">
                    <div className="text-[11px] text-zinc-500 flex items-center gap-1">
                      <Building2 className="w-3 h-3" /> Perusahaan
                    </div>
                    <div className="font-semibold text-zinc-900 mt-0.5">
                      {selectedLead.company}
                    </div>
                  </div>
                )}
                <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-100">
                  <div className="text-[11px] text-zinc-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> Masuk
                  </div>
                  <div className="font-semibold text-zinc-900 mt-0.5 tabular-nums">
                    {new Date(selectedLead.created_at).toLocaleDateString("id-ID", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-zinc-500 uppercase">Kontak</div>
                <div className="flex flex-wrap gap-2">
                  {selectedLead.whatsapp && (
                    <a
                      href={formatWaLink(selectedLead.whatsapp) || "#"}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      {selectedLead.whatsapp}
                    </a>
                  )}
                  {selectedLead.email && (
                    <a
                      href={`mailto:${selectedLead.email}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-100 text-zinc-700 border border-zinc-200 text-xs font-semibold"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      {selectedLead.email}
                    </a>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-zinc-500 uppercase">
                  Kebutuhan & Pesan
                </div>
                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-100 space-y-1.5">
                  <div className="font-semibold text-zinc-900">
                    {selectedLead.service_interest || "Konsultasi Umum"}
                    {selectedLead.budget_estimate ? ` — ${selectedLead.budget_estimate}` : ""}
                  </div>
                  <p className="text-zinc-600 whitespace-pre-wrap text-xs leading-relaxed">
                    {selectedLead.message || "Tidak ada pesan tambahan."}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-500 uppercase block">
                  Catatan Internal Tim
                </label>
                <textarea
                  rows={4}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Tulis hasil follow-up, link proposal, atau next action..."
                  className="w-full p-3 text-sm bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/30"
                />
                <button
                  onClick={() =>
                    handleUpdateLead(selectedLead.id, { notes: notesDraft })
                  }
                  disabled={savingId === selectedLead.id}
                  className="w-full py-2 rounded-xl bg-zinc-900 text-white text-xs font-semibold hover:bg-zinc-800 transition"
                >
                  Simpan Catatan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Manual Lead Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleCreateManualLead}
            className="w-full max-w-md bg-white rounded-2xl border border-zinc-200 shadow-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-zinc-900">Tambah Lead Manual</h2>
              <button
                type="button"
                onClick={() => setIsAddOpen(false)}
                className="p-1.5 rounded-lg hover:bg-zinc-100 text-zinc-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <input
                required
                placeholder="Nama Klien *"
                value={newLead.name}
                onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  placeholder="WhatsApp (08...)"
                  value={newLead.whatsapp}
                  onChange={(e) => setNewLead({ ...newLead, whatsapp: e.target.value })}
                  className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={newLead.email}
                  onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                  className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
                />
              </div>
              <input
                placeholder="Perusahaan / Brand"
                value={newLead.company}
                onChange={(e) => setNewLead({ ...newLead, company: e.target.value })}
                className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  placeholder="Layanan (Web, POS, dll)"
                  value={newLead.service_interest}
                  onChange={(e) =>
                    setNewLead({ ...newLead, service_interest: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
                />
                <input
                  placeholder="Estimasi Budget"
                  value={newLead.budget_estimate}
                  onChange={(e) =>
                    setNewLead({ ...newLead, budget_estimate: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
                />
              </div>
              <textarea
                rows={3}
                placeholder="Ringkasan kebutuhan..."
                value={newLead.message}
                onChange={(e) => setNewLead({ ...newLead, message: e.target.value })}
                className="w-full px-3 py-2 border border-zinc-200 rounded-xl"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsAddOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-zinc-600 hover:bg-zinc-100 rounded-xl"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold bg-zinc-900 text-white rounded-xl hover:bg-zinc-800"
              >
                Simpan Lead
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-semibold shadow-lg">
          <CheckCircle2 className="w-4 h-4 text-teal-400" />
          {toast}
        </div>
      )}
    </div>
  );
}
