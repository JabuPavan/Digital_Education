"use client";
import React, { useState, use } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, Video, DollarSign, BarChart3, 
  Upload, Star, Clock, CheckCircle, 
  AlertCircle, Sparkles, TrendingUp, Globe,
  ArrowRight, PlayCircle, ShieldCheck
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Creator Home", href: "/creator", icon: LayoutDashboard },
  { label: "My Content", href: "/creator/content", icon: Video },
  { label: "Earnings", href: "/creator/earnings", icon: DollarSign },
  { label: "Analytics", href: "/creator/analytics", icon: BarChart3 },
  { label: "Reputation", href: "/creator/reputation", icon: Star },
  { label: "Community", href: "/creator/community", icon: Globe },
];

const concepts = [
  { title: "Laws of Motion - Visualization", subject: "Physics", status: "Approved", earnings: "₹4,500", views: "12k" },
  { title: "Chemical Bonding 3D", subject: "Chemistry", status: "Pending", earnings: "₹0", views: "-" },
  { title: "Photosynthesis Explained", subject: "Biology", status: "Approved", earnings: "₹3,200", views: "8.5k" },
  { title: "Algebraic Identities", subject: "Math", status: "Needs Revision", earnings: "₹0", views: "-" },
];

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export default function CreatorDashboard({ params }: PageProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const currentSlug = slug?.[0];

  const renderContent = () => {
    switch (currentSlug) {
      case "content":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black tracking-tight text-slate-900">My Visual Content</h2>
                <p className="text-sm text-slate-500">Track and manage your uploaded visualizations, draft lessons, and review audits.</p>
              </div>
              <button className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-brand-purple text-white font-bold text-sm shadow-lg shadow-brand-purple/10">
                <Upload className="w-4 h-4" />
                Upload New Concept
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50/50 text-[10px] uppercase font-bold text-slate-400 tracking-widest border-b border-slate-100">
                      <th className="px-6 py-4">Concept Title</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Earnings</th>
                      <th className="px-6 py-4">Performance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {concepts.map((c, i) => (
                      <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-4">
                          <p className="text-sm font-bold text-slate-900 group-hover:text-brand-purple transition-colors">{c.title}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{c.subject}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className={cn(
                            "px-3 py-1 rounded-full text-[10px] font-bold",
                            c.status === "Approved" ? "bg-green-100 text-green-700" :
                            c.status === "Pending" ? "bg-yellow-100 text-yellow-700" :
                            "bg-red-100 text-red-700"
                          )}>
                            {c.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-bold text-slate-900">{c.earnings}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-500">{c.views}</span>
                            {c.views !== "-" && <TrendingUp className="w-3 h-3 text-green-500" />}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        );

      case "earnings":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">Earnings Tracker</h2>
              <p className="text-sm text-slate-500">View payout history, active balances, and financial stats.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Available Payout</p>
                <p className="text-3xl font-black text-slate-900">₹7,700</p>
                <button className="w-full mt-6 py-3 bg-brand-purple text-white font-bold text-xs rounded-xl shadow-lg shadow-brand-purple/10">
                  Request Payout
                </button>
              </div>

              <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Total Earned</p>
                  <p className="text-3xl font-black text-slate-950">₹42,850</p>
                </div>
                <p className="text-[10px] text-slate-400 font-semibold mt-4">Calculated from 28 approved concepts</p>
              </div>

              <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Payout Tier</p>
                  <p className="text-3xl font-black text-brand-purple">Gold Payout (1.2x)</p>
                </div>
                <p className="text-[10px] text-slate-400 font-semibold mt-4">840 points in Reputation Hub</p>
              </div>
            </div>
          </motion.div>
        );

      case "analytics":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">Creator Analytics</h2>
              <p className="text-sm text-slate-500">Track visual engagement curves and check trending subject tags.</p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm">
              <h3 className="font-bold text-slate-900 mb-6">Audience Views History</h3>
              <div className="h-48 flex items-end gap-3 md:gap-4 px-2">
                {[40, 65, 45, 90, 70, 85, 60, 95, 55, 75, 80, 100].map((h, i) => (
                  <div key={i} className="flex-1 bg-gradient-to-t from-brand-purple/20 to-brand-purple rounded-t-lg relative group" style={{ height: `${h}%` }}>
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {h*12} views
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );

      case "reputation":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">Reputation Hub</h2>
              <p className="text-sm text-slate-500">Unlock tiers, review moderation audits, and boost payout rates.</p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-900">Reputation Score</h3>
                <span className="text-xs font-bold text-brand-purple bg-brand-purple/10 px-2 py-1 rounded-lg">840 / 1000</span>
              </div>
              <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
                <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-brand-purple to-brand-cyan rounded-full" style={{ width: "84%" }} />
              </div>
              <p className="text-[10px] text-slate-500 text-center font-medium">You are 160 points away from **Diamond Level** (higher payout tier).</p>
            </div>
          </motion.div>
        );

      case "community":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">Independent Educator Community</h2>
              <p className="text-sm text-slate-500">Share tips, collaborate on 3D templates, and discuss digital visual learning.</p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm text-center py-12">
              <Globe className="w-12 h-12 text-brand-purple mx-auto mb-4" />
              <h3 className="font-bold text-slate-900 text-base mb-2">Community forum loading...</h3>
              <p className="text-xs text-slate-400 font-medium">Collaborate with over 500 verified creators globally.</p>
            </div>
          </motion.div>
        );

      default:
        return (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              <StatCard title="Total Earnings" value="₹42,850" change="+12%" icon={DollarSign} iconColor="bg-green-500" delay={0} />
              <StatCard title="Approved Concepts" value="28" change="+3" icon={CheckCircle} iconColor="bg-brand-blue" delay={0.1} />
              <StatCard title="Total Views" value="145k" icon={PlayCircle} iconColor="bg-brand-purple" delay={0.2} />
              <StatCard title="Reputation Level" value="Gold" icon={Star} iconColor="bg-yellow-500" delay={0.3} />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {/* Main Content Area */}
              <div className="xl:col-span-2 space-y-8">
                {/* Performance Chart Placeholder */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">Concept Performance</h2>
                      <p className="text-xs text-slate-500">Earnings & views over the last 30 days</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-3 py-1.5 rounded-lg bg-slate-50 text-[10px] font-bold text-slate-400">7 Days</button>
                      <button className="px-3 py-1.5 rounded-lg bg-brand-purple/10 text-[10px] font-bold text-brand-purple">30 Days</button>
                    </div>
                  </div>
                  <div className="h-64 flex items-end gap-2 md:gap-4 px-2">
                    {[40, 65, 45, 90, 70, 85, 60, 95, 55, 75, 80, 100].map((h, i) => (
                      <motion.div 
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 1, delay: 0.5 + i * 0.05 }}
                        className="flex-1 bg-gradient-to-t from-brand-purple/20 to-brand-purple rounded-t-lg relative group"
                      >
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          Day {i+1}: {h*12} views
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* My Concepts Table */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
                  <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-900">Recent Uploads</h2>
                    <span className="text-brand-purple text-xs font-bold hover:underline cursor-pointer" onClick={() => window.location.href = "/creator/content"}>View All Content</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-slate-50/50 text-[10px] uppercase font-bold text-slate-400 tracking-widest border-b border-slate-100">
                          <th className="px-6 py-4">Concept Title</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Earnings</th>
                          <th className="px-6 py-4">Performance</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {concepts.map((c, i) => (
                          <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                            <td className="px-6 py-4">
                              <p className="text-sm font-bold text-slate-900 group-hover:text-brand-purple transition-colors">{c.title}</p>
                              <p className="text-[10px] text-slate-500">{c.subject}</p>
                            </td>
                            <td className="px-6 py-4">
                              <span className={cn(
                                "px-3 py-1 rounded-full text-[10px] font-bold",
                                c.status === "Approved" ? "bg-green-100 text-green-700" :
                                c.status === "Pending" ? "bg-yellow-100 text-yellow-700" :
                                "bg-red-100 text-red-700"
                              )}>
                                {c.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm font-bold text-slate-900">{c.earnings}</td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-slate-500">{c.views}</span>
                                {c.views !== "-" && <TrendingUp className="w-3 h-3 text-green-500" />}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              </div>

              {/* Sidebar Cards */}
              <div className="space-y-6">
                {/* Upload Card */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }} className="bg-gradient-to-br from-brand-purple to-indigo-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center mb-6">
                      <Upload className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Upload New Concept</h3>
                    <p className="text-white/70 text-xs mb-6 leading-relaxed">Select a subject, upload your 2D/3D visualization, and submit for review to start earning.</p>
                    <button className="w-full py-4 bg-white text-brand-purple font-bold text-sm rounded-2xl hover:scale-[1.02] transition-transform shadow-lg" onClick={() => window.location.href = "/creator/content"}>
                      Launch Upload Center
                    </button>
                  </div>
                </motion.div>

                {/* AI Insights Card */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 }} className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-brand-cyan/10 rounded-xl flex items-center justify-center text-brand-cyan">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-slate-900">AI Quality Insights</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Recommendation</p>
                      <p className="text-xs text-slate-700 font-medium leading-relaxed">Your &quot;Chemical Bonding&quot; video could benefit from more 3D labels during the first 2 minutes.</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Trending Subject</p>
                      <p className="text-xs text-slate-700 font-medium leading-relaxed">High demand for &quot;Thermodynamics&quot; 3D models this month. 1.5x earnings potential.</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar 
        title="DE Creator" 
        subtitle="Independent Educator" 
        navItems={navItems} 
        accentColor="from-brand-purple to-brand-blue" 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <DashboardHeader 
          title={
            currentSlug === "content" ? "My Content" :
            currentSlug === "earnings" ? "Financial Dashboard" :
            currentSlug === "analytics" ? "Syllabus Analytics" :
            currentSlug === "reputation" ? "Reputation Hub" :
            currentSlug === "community" ? "Educator Forums" :
            "Creator Studio"
          } 
          subtitle={
            currentSlug === "content" ? "Status and audit logs" :
            currentSlug === "earnings" ? "Overview of payouts" :
            currentSlug === "analytics" ? "Watch-time curves" :
            currentSlug === "reputation" ? "XP progress and tiers" :
            currentSlug === "community" ? "Verified creator forums" :
            "Welcome back, Prof. Khanna! Your content is trending. 🚀"
          } 
          userName="Prof. Khanna" 
          userAvatar="https://i.pravatar.cc/80?img=12"
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        
        <main className="flex-1 p-4 md:p-8 space-y-8 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
