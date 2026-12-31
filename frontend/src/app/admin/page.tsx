"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Lock,
  LogOut,
  Search,
  Download,
  RefreshCw,
  Trash2,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Users,
  MessageSquare,
  CheckCircle2,
} from "lucide-react";
import type { EnquiryRecord, EnquiryStatus } from "@/lib/enquiriesStore";

const STATUSES: EnquiryStatus[] = [
  "New",
  "Contacted",
  "Follow-up",
  "Qualified",
  "Converted",
  "Lost",
];

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  New: "bg-amber-100 text-amber-900 border-amber-300",
  Contacted: "bg-blue-100 text-blue-900 border-blue-300",
  "Follow-up": "bg-purple-100 text-purple-900 border-purple-300",
  Qualified: "bg-teal-100 text-teal-900 border-teal-300",
  Converted: "bg-emerald-100 text-emerald-900 border-emerald-300",
  Lost: "bg-stone-200 text-stone-700 border-stone-300",
};

export default function AdminDashboardPage() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);

  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selected, setSelected] = useState<EnquiryRecord | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [savingNote, setSavingNote] = useState(false);

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/enquiries");
      if (res.ok) {
        const data = await res.json();
        setEnquiries(data.enquiries || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch("/api/admin/login")
      .then((r) => r.json())
      .then((d) => {
        if (d.authenticated) {
          setAuthenticated(true);
          fetchEnquiries();
        }
      })
      .finally(() => setCheckingAuth(false));
  }, [fetchEnquiries]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthenticated(true);
      setPassword("");
      fetchEnquiries();
    } else {
      setAuthError("Incorrect admin passcode.");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthenticated(false);
    setEnquiries([]);
    setSelected(null);
  };

  const updateEnquiry = async (
    id: string,
    patch: { status?: EnquiryStatus; internal_note?: string }
  ) => {
    const res = await fetch("/api/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    if (res.ok) {
      const updated: EnquiryRecord = await res.json();
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? updated : item))
      );
      if (selected?.id === id) setSelected(updated);
    }
  };

  const deleteEnquiry = async (id: string) => {
    if (!confirm("Delete this enquiry record?")) return;
    const res = await fetch(`/api/enquiries?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
      if (selected?.id === id) setSelected(null);
    }
  };

  const exportCsv = () => {
    const headers = [
      "ID",
      "Name",
      "Phone",
      "Email",
      "Event Type",
      "Tentative Date",
      "Location",
      "Guests",
      "Status",
      "Source",
      "Created At",
      "Message",
      "Internal Note",
    ];
    const rows = enquiries.map((e) =>
      [
        e.id,
        e.name,
        e.phone,
        e.email,
        e.event_type,
        e.tentative_date,
        e.location,
        e.guest_range,
        e.status,
        e.source_page,
        e.created_at,
        e.message,
        e.internal_note,
      ]
        .map((v) => `"${String(v || "").replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `eternity-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = enquiries.filter((e) => {
    const matchesStatus = statusFilter === "All" || e.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      e.name.toLowerCase().includes(q) ||
      e.phone.toLowerCase().includes(q) ||
      e.event_type.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q) ||
      e.id.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  if (checkingAuth) {
    return (
      <section className="pt-36 pb-24 bg-ivory min-h-[70vh] flex items-center justify-center">
        <p className="text-sm text-muted">Loading Admin Panel...</p>
      </section>
    );
  }

  if (!authenticated) {
    return (
      <section className="pt-36 pb-24 bg-ivory min-h-[75vh] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-ivory-card border border-border-warm rounded-3xl p-8 shadow-md space-y-6">
          <div className="text-center space-y-2">
            <span className="w-12 h-12 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center mx-auto text-gold-dark">
              <Lock className="w-5 h-5" />
            </span>
            <h1 className="font-editorial text-3xl text-charcoal">
              Eternity Events Admin
            </h1>
            <p className="text-xs text-muted">
              Enter your admin passcode to view and manage Contact Form
              enquiries.
            </p>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs text-center">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-passcode"
                className="block text-xs font-semibold text-charcoal mb-1.5"
              >
                Admin Passcode
              </label>
              <input
                id="admin-passcode"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter passcode"
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-border-warm text-sm text-charcoal focus:outline-none focus:border-gold"
              />
            </div>
            <button
              type="submit"
              className="btn-gold w-full py-3 rounded-full text-xs font-semibold uppercase tracking-wider"
            >
              Sign In to Admin Panel
            </button>
          </form>
        </div>
      </section>
    );
  }

  const totalCount = enquiries.length;
  const newCount = enquiries.filter((e) => e.status === "New").length;
  const activeCount = enquiries.filter(
    (e) =>
      e.status === "Contacted" ||
      e.status === "Follow-up" ||
      e.status === "Qualified"
  ).length;
  const convertedCount = enquiries.filter(
    (e) => e.status === "Converted"
  ).length;

  return (
    <section className="pt-28 pb-20 bg-ivory min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-warm pb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold">
              Admin Dashboard
            </span>
            <h1 className="font-editorial text-4xl text-charcoal">
              Enquiries &amp; Leads
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={fetchEnquiries}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ivory-card border border-border-warm text-xs font-semibold text-charcoal hover:border-gold"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <button
              type="button"
              onClick={exportCsv}
              disabled={enquiries.length === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ivory-card border border-border-warm text-xs font-semibold text-charcoal hover:border-gold disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-charcoal text-[#FAF6F0] text-xs font-semibold hover:bg-charcoal-soft"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Enquiries", val: totalCount },
            { label: "New Leads", val: newCount },
            { label: "In Follow-Up", val: activeCount },
            { label: "Converted", val: convertedCount },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-ivory-card border border-border-warm rounded-2xl p-5"
            >
              <span className="text-xs uppercase tracking-wider text-muted font-semibold">
                {stat.label}
              </span>
              <p className="font-editorial text-4xl text-charcoal mt-1">
                {stat.val}
              </p>
            </div>
          ))}
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, event type, city, or ID..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-ivory-card border border-border-warm text-sm text-charcoal focus:outline-none focus:border-gold"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {["All", ...STATUSES].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  statusFilter === st
                    ? "bg-gold text-charcoal border-gold"
                    : "bg-ivory-card text-charcoal border-border-warm hover:border-gold"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content: Table + Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-ivory-card border border-border-warm rounded-2xl overflow-hidden">
            {filtered.length === 0 ? (
              <div className="p-12 text-center space-y-2">
                <p className="font-editorial text-2xl text-charcoal">
                  No enquiries found
                </p>
                <p className="text-xs text-muted">
                  Submissions from the Contact Form or Service pages will appear
                  here automatically.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-border-warm">
                {filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelected(item);
                      setNoteDraft(item.internal_note || "");
                    }}
                    className={`w-full text-left p-5 hover:bg-ivory-deep/60 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      selected?.id === item.id ? "bg-ivory-deep/80" : ""
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-sm text-charcoal">
                          {item.name}
                        </span>
                        <span className="text-[11px] text-muted">
                          {item.id}
                        </span>
                      </div>
                      <p className="text-xs text-gold-dark font-medium">
                        {item.event_type} · {item.location}
                      </p>
                      <p className="text-xs text-muted">
                        {item.phone} ·{" "}
                        {new Date(item.created_at).toLocaleString()}
                      </p>
                    </div>

                    <span
                      className={`self-start sm:self-center px-3 py-1 rounded-full text-[11px] font-semibold border ${
                        STATUS_BADGE[item.status]
                      }`}
                    >
                      {item.status}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Selected Enquiry Detail */}
          <div className="lg:col-span-5 bg-ivory-card border border-border-warm rounded-2xl p-6 space-y-5">
            {!selected ? (
              <div className="py-12 text-center text-sm text-muted">
                Select an enquiry on the left to view full details, update
                status, or add internal notes.
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between gap-3 border-b border-border-warm pb-4">
                  <div>
                    <span className="text-[11px] font-semibold text-gold-dark uppercase tracking-wider">
                      {selected.id}
                    </span>
                    <h2 className="font-editorial text-2xl text-charcoal">
                      {selected.name}
                    </h2>
                    <p className="text-xs text-muted">
                      Source: {selected.source_page}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteEnquiry(selected.id)}
                    aria-label="Delete enquiry"
                    className="p-2 rounded-lg text-muted hover:text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2.5 text-sm text-charcoal">
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-gold-dark shrink-0" />
                    <a
                      href={`tel:${selected.phone}`}
                      className="hover:underline"
                    >
                      {selected.phone}
                    </a>
                  </div>
                  {selected.email && (
                    <div className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-gold-dark shrink-0" />
                      <a
                        href={`mailto:${selected.email}`}
                        className="hover:underline"
                      >
                        {selected.email}
                      </a>
                    </div>
                  )}
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-gold-dark shrink-0" />
                    <span>{selected.location}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-gold-dark shrink-0" />
                    <span>
                      Tentative Date:{" "}
                      {selected.tentative_date || "Not specified"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Users className="w-4 h-4 text-gold-dark shrink-0" />
                    <span>
                      Guests: {selected.guest_range || "Not specified"}
                    </span>
                  </div>
                  {selected.message && (
                    <div className="flex items-start gap-2.5 pt-1">
                      <MessageSquare className="w-4 h-4 text-gold-dark shrink-0 mt-1" />
                      <p className="text-xs text-charcoal-soft bg-ivory-deep/60 p-3 rounded-xl w-full leading-relaxed">
                        {selected.message}
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-2 pt-2 border-t border-border-warm">
                  <label
                    htmlFor="lead-status"
                    className="block text-xs font-semibold text-charcoal"
                  >
                    Lead Status
                  </label>
                  <select
                    id="lead-status"
                    value={selected.status}
                    onChange={(e) =>
                      updateEnquiry(selected.id, {
                        status: e.target.value as EnquiryStatus,
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-border-warm text-sm text-charcoal focus:outline-none focus:border-gold"
                  >
                    {STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="lead-note"
                    className="block text-xs font-semibold text-charcoal"
                  >
                    Internal Note
                  </label>
                  <textarea
                    id="lead-note"
                    rows={3}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder="Add follow-up notes, venue ideas, or call summary..."
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-border-warm text-sm text-charcoal focus:outline-none focus:border-gold"
                  />
                  <button
                    type="button"
                    disabled={savingNote}
                    onClick={async () => {
                      setSavingNote(true);
                      await updateEnquiry(selected.id, {
                        internal_note: noteDraft,
                      });
                      setSavingNote(false);
                    }}
                    className="btn-gold inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {savingNote ? "Saving..." : "Save Note"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
