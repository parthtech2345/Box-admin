"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  Building2,
  Trash2,
  RefreshCw,
  ArrowLeft,
  Search,
  Inbox,
  Package,
} from "lucide-react";

interface Inquiry {
  _id: string;
  inquiryId?: string;
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  inquiryType?: string;
  category?: string;
  boxType?: string;
  quantity?: string;
  subject?: string;
  message?: string;
  status?: string;
  createdAt?: string;
}

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/inquiries");
      const data = await res.json();
      if (data.success) {
        setInquiries(data.inquiries || []);
      }
    } catch (e) {
      console.error("Error loading inquiries:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleStatusChange = async (id: string, status: string) => {
    setInquiries((prev) =>
      prev.map((item) => (item._id === id ? { ...item, status } : item))
    );
    try {
      await fetch("/api/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
    } catch (e) {
      console.error("Failed to update status:", e);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this inquiry?")) return;
    try {
      const res = await fetch("/api/inquiries", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (data.success) {
        setInquiries((prev) => prev.filter((item) => item._id !== id));
      }
    } catch (e) {
      console.error("Failed to delete inquiry:", e);
    }
  };

  const filtered = inquiries.filter((inq) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      inq.name?.toLowerCase().includes(q) ||
      inq.company?.toLowerCase().includes(q) ||
      inq.email?.toLowerCase().includes(q) ||
      inq.message?.toLowerCase().includes(q) ||
      inq.subject?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-[#E4DED3] rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A65D32] hover:text-[#E97835] mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Dashboard</span>
          </Link>
          <h1 className="text-2xl font-bold text-[#202A2E] tracking-tight">
            Customer Inquiries ({inquiries.length})
          </h1>
          <p className="text-xs text-[#62574D] mt-1">
            All quote requests, custom packaging requirements, and contact form submissions.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchInquiries}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E4DED3] bg-[#FAF7F2] hover:bg-[#F0EAE0] text-[#202A2E] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50 self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#8C989E] absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, company, email, or message..."
          className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-[#E4DED3] text-sm text-[#202A2E] focus:outline-none focus:border-[#E97835]"
        />
      </div>

      {/* List */}
      {loading ? (
        <div className="bg-white border border-[#E4DED3] rounded-2xl p-12 text-center text-sm text-[#62574D]">
          Loading inquiries...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-[#E4DED3] rounded-2xl p-12 text-center space-y-2">
          <Inbox className="w-8 h-8 text-[#D1B48C] mx-auto" />
          <p className="text-sm font-bold text-[#202A2E]">No inquiries found</p>
          <p className="text-xs text-[#62574D]">
            New submissions from the website will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((inq) => (
            <div
              key={inq._id}
              className="bg-white border border-[#E4DED3] rounded-2xl p-5 sm:p-6 shadow-xs space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-[#202A2E]">
                      {inq.name || "Customer"}
                    </h3>
                    {inq.inquiryType && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E97835]/10 text-[#E97835] text-[11px] font-bold uppercase tracking-wider">
                        {inq.inquiryType}
                      </span>
                    )}
                    {inq.inquiryId && (
                      <span className="text-[11px] font-mono text-[#8C989E]">
                        #{inq.inquiryId}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#62574D] mt-1.5">
                    {inq.company && (
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-[#A65D32]" />
                        {inq.company}
                      </span>
                    )}
                    {inq.email && (
                      <a
                        href={`mailto:${inq.email}`}
                        className="inline-flex items-center gap-1 hover:text-[#E97835]"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#A65D32]" />
                        {inq.email}
                      </a>
                    )}
                    {inq.phone && (
                      <a
                        href={`tel:${inq.phone}`}
                        className="inline-flex items-center gap-1 hover:text-[#E97835]"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#A65D32]" />
                        {inq.phone}
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <select
                    value={inq.status || "new"}
                    onChange={(e) => handleStatusChange(inq._id, e.target.value)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider border cursor-pointer focus:outline-none ${
                      (inq.status || "new") === "new"
                        ? "bg-blue-50 text-blue-700 border-blue-200"
                        : inq.status === "reviewed"
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : inq.status === "quoted"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-gray-100 text-gray-600 border-gray-200"
                    }`}
                  >
                    <option value="new">New</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="quoted">Quoted</option>
                    <option value="closed">Closed</option>
                  </select>
                  <span className="text-xs text-[#8C989E]">
                    {inq.createdAt
                      ? new Date(inq.createdAt).toLocaleString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "Recent"}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDelete(inq._id)}
                    className="p-2 rounded-lg text-[#8C989E] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    title="Delete inquiry"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {(inq.subject || inq.boxType || inq.quantity) && (
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#202A2E] bg-[#FAF7F2] px-3.5 py-2 rounded-xl border border-[#E4DED3]/70">
                  <Package className="w-3.5 h-3.5 text-[#A65D32] shrink-0" />
                  {inq.subject && <span className="font-semibold">{inq.subject}</span>}
                  {inq.boxType && <span>• Ply/Type: {inq.boxType}</span>}
                  {inq.quantity && <span>• Qty: {inq.quantity}</span>}
                </div>
              )}

              {inq.message && (
                <p className="text-sm text-[#62574D] leading-relaxed whitespace-pre-line">
                  {inq.message}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
