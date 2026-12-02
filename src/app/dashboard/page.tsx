"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Package,
  Factory,
  Cog,
  FileText,
  Mail,
  ExternalLink,
  ArrowRight,
  RefreshCw,
  Sliders,
  Leaf,
  Image as ImageIcon,
  Layers,
  Sparkles,
  Inbox,
} from "lucide-react";

interface DashboardStats {
  products: number;
  industries: number;
  machinery: number;
  blogs: number;
  inquiries: number;
}

interface InquiryItem {
  _id: string;
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  subject?: string;
  message?: string;
  createdAt?: string;
}

export default function DashboardOverviewPage() {
  const [stats, setStats] = useState<DashboardStats>({
    products: 0,
    industries: 0,
    machinery: 0,
    blogs: 0,
    inquiries: 0,
  });
  const [recentInquiries, setRecentInquiries] = useState<InquiryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const websiteUrl =
    process.env.NEXT_PUBLIC_WEBSITE_URL || "https://box-website-chi.vercel.app";

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/dashboard-stats");
      const data = await res.json();
      if (data.success) {
        setStats(data.stats);
        setRecentInquiries(data.recentInquiries || []);
      }
    } catch (e) {
      console.error("Failed to load dashboard stats", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const statCards = [
    {
      label: "Total Products",
      value: stats.products,
      href: "/dashboard/products/categories",
      icon: Package,
      color: "text-[#E97835]",
      bg: "bg-[#E97835]/10",
    },
    {
      label: "Industries",
      value: stats.industries,
      href: "/dashboard/industries/items",
      icon: Factory,
      color: "text-[#A65D32]",
      bg: "bg-[#A65D32]/10",
    },
    {
      label: "Machinery",
      value: stats.machinery,
      href: "/dashboard/machinery",
      icon: Cog,
      color: "text-[#202A2E]",
      bg: "bg-[#202A2E]/10",
    },
    {
      label: "Blog Articles",
      value: stats.blogs,
      href: "/dashboard/blogs",
      icon: FileText,
      color: "text-emerald-700",
      bg: "bg-emerald-500/10",
    },
    {
      label: "Total Inquiries",
      value: stats.inquiries,
      href: "/dashboard/inquiries",
      icon: Mail,
      color: "text-blue-700",
      bg: "bg-blue-500/10",
    },
  ];

  const quickLinks = [
    {
      title: "Products Catalog",
      desc: "Add, edit, or reorder corrugated box products",
      href: "/dashboard/products/categories",
      icon: Package,
    },
    {
      title: "Blogs & Insights",
      desc: "Publish articles, guides, and SEO metadata",
      href: "/dashboard/blogs",
      icon: FileText,
    },
    {
      title: "Industries",
      desc: "Manage industry-specific packaging solutions",
      href: "/dashboard/industries/items",
      icon: Factory,
    },
    {
      title: "Machinery",
      desc: "Update plant machinery & testing equipment",
      href: "/dashboard/machinery",
      icon: Cog,
    },
    {
      title: "Custom Packaging",
      desc: "Configure custom box options & specs",
      href: "/dashboard/custom-packaging",
      icon: Layers,
    },
    {
      title: "Sustainability",
      desc: "Update eco-friendly & green initiatives",
      href: "/dashboard/sustainability",
      icon: Leaf,
    },
    {
      title: "Gallery",
      desc: "Manage showcase photos & media",
      href: "/dashboard/gallery",
      icon: ImageIcon,
    },
    {
      title: "Site Management",
      desc: "Global settings, header, footer & contact info",
      href: "/dashboard/management",
      icon: Sliders,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Welcome Banner */}
      <div className="bg-white border border-[#E4DED3] rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#D1B48C]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E97835]/10 border border-[#E97835]/20 text-[#E97835] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AAVRIT PACKAGING • Admin Overview</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#202A2E] tracking-tight">
            Website Control Center
          </h1>
          <p className="text-sm text-[#62574D] mt-1.5">
            Live overview of your products, blogs, industries, machinery, and customer inquiries stored in MongoDB Atlas.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={fetchStats}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E4DED3] bg-[#FAF7F2] hover:bg-[#F0EAE0] text-[#202A2E] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <a
            href={websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#202A2E] hover:bg-[#E97835] text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <span>View Live Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group bg-white border border-[#E4DED3] hover:border-[#E97835]/50 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${card.color}`} />
                </div>
                <ArrowRight className="w-4 h-4 text-[#8C989E] group-hover:text-[#E97835] group-hover:translate-x-0.5 transition-all" />
              </div>
              <div>
                <p className="text-3xl font-bold text-[#202A2E] tracking-tight">
                  {loading ? "—" : card.value}
                </p>
                <p className="text-xs font-semibold text-[#62574D] mt-1">
                  {card.label}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Inquiries + Quick Management */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Inquiries */}
        <div className="lg:col-span-7 bg-white border border-[#E4DED3] rounded-2xl p-6 shadow-xs flex flex-col">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#FAF7F2]">
            <div>
              <h2 className="text-lg font-bold text-[#202A2E]">Recent Inquiries</h2>
              <p className="text-xs text-[#62574D]">
                Latest quote requests &amp; contact messages
              </p>
            </div>
            <Link
              href="/dashboard/inquiries"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A65D32] hover:text-[#E97835] transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="py-12 text-center text-sm text-[#62574D]">
              Loading inquiries...
            </div>
          ) : recentInquiries.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <Inbox className="w-8 h-8 text-[#D1B48C] mx-auto" />
              <p className="text-sm font-medium text-[#202A2E]">No inquiries yet</p>
              <p className="text-xs text-[#62574D]">
                New customer quote requests from the website will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#FAF7F2]">
              {recentInquiries.map((inq) => (
                <div key={inq._id} className="py-3.5 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#202A2E] truncate">
                      {inq.name || "Customer"}{" "}
                      {inq.company ? (
                        <span className="font-normal text-[#62574D]">• {inq.company}</span>
                      ) : null}
                    </p>
                    <p className="text-xs text-[#62574D] truncate mt-0.5">
                      {inq.email || inq.phone || "No contact info"}
                    </p>
                    {inq.message && (
                      <p className="text-xs text-[#62574D] line-clamp-1 mt-1">
                        {inq.message}
                      </p>
                    )}
                  </div>
                  <span className="text-[11px] text-[#8C989E] whitespace-nowrap shrink-0">
                    {inq.createdAt
                      ? new Date(inq.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                        })
                      : "Recent"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Management Links */}
        <div className="lg:col-span-5 bg-white border border-[#E4DED3] rounded-2xl p-6 shadow-xs">
          <div className="pb-4 mb-4 border-b border-[#FAF7F2]">
            <h2 className="text-lg font-bold text-[#202A2E]">Quick Management</h2>
            <p className="text-xs text-[#62574D]">
              Jump directly to any website section
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group p-3.5 rounded-xl border border-[#E4DED3] hover:border-[#E97835]/50 bg-[#FAF7F2]/60 hover:bg-white transition-all flex items-start gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-white border border-[#E4DED3] flex items-center justify-center shrink-0 group-hover:border-[#E97835]/40">
                    <Icon className="w-4 h-4 text-[#A65D32]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#202A2E] group-hover:text-[#A65D32] truncate">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-[#62574D] line-clamp-2 mt-0.5 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
