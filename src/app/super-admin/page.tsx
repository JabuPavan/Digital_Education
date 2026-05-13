"use client";
import React, { useState } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";
import { motion } from "framer-motion";
import {
  LayoutDashboard, School, Users, CreditCard, BarChart3,
  Settings, Shield, HardDrive, Globe, TrendingUp, CheckCircle, AlertCircle,
} from "lucide-react";

const navItems = [
  { label: "Overview", href: "/super-admin", icon: LayoutDashboard },
  { label: "Schools", href: "/super-admin/schools", icon: School },
  { label: "Users", href: "/super-admin/users", icon: Users },
  { label: "Subscriptions", href: "/super-admin/subscriptions", icon: CreditCard },
  { label: "Revenue", href: "/super-admin/revenue", icon: TrendingUp },
  { label: "Analytics", href: "/super-admin/analytics", icon: BarChart3 },
  { label: "Content", href: "/super-admin/content", icon: Globe },
  { label: "Storage", href: "/super-admin/storage", icon: HardDrive },
  { label: "Security", href: "/super-admin/security", icon: Shield },
  { label: "Settings", href: "/super-admin/settings", icon: Settings },
];

const schools = [
  { name: "Delhi Public School", students: 1240, plan: "Premium", status: "Active", revenue: "₹4.96L" },
  { name: "Ryan International", students: 890, plan: "AI Smart", status: "Active", revenue: "₹3.56L" },
  { name: "Lotus Valley", students: 620, plan: "Basic", status: "Active", revenue: "₹1.86L" },
  { name: "St. Xavier's", students: 430, plan: "Premium", status: "Trial", revenue: "₹0" },
  { name: "Amity School", students: 980, plan: "Premium", status: "Active", revenue: "₹3.92L" },
];

const barData = [55, 70, 60, 85, 75, 92, 80, 95, 88, 72, 91, 96];

export default function SuperAdminPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar
        title="Super Admin"
        subtitle="DE Control Panel"
        navItems={navItems}
        accentColor="from-brand-blue to-brand-purple"
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <DashboardHeader
          title="Global Overview"
          subtitle="DE – Digital Education · Super Admin"
          userName="Super Admin"
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <main className="flex-1 p-4 md:p-8 space-y-8 overflow-y-auto">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            <StatCard title="Total Schools" value="512" change="+14%" icon={School} iconColor="bg-brand-blue" delay={0} />
            <StatCard title="Total Students" value="1.2M" change="+22%" icon={Users} iconColor="bg-brand-purple" delay={0.1} />
            <StatCard title="Monthly Revenue" value="₹84.2L" change="+18%" icon={TrendingUp} iconColor="bg-green-500" delay={0.2} />
            <StatCard title="Active Lessons" value="47,832" change="+31%" icon={BarChart3} iconColor="bg-orange-500" delay={0.3} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Revenue Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-4 md:p-6"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-bold text-slate-900">Revenue Overview</h2>
                  <p className="text-[10px] md:text-xs text-slate-500 mt-0.5">Monthly recurring revenue across all schools</p>
                </div>
                <span className="text-[10px] md:text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">↑ 18% vs last year</span>
              </div>
              <div className="flex items-end gap-1.5 md:gap-2 h-40">
                {barData.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.6, delay: 0.5 + i * 0.04 }}
                    className="flex-1 rounded-t-lg bg-gradient-to-t from-brand-blue to-brand-purple opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                    style={{ alignSelf: "flex-end" }}
                  />
                ))}
              </div>
              <div className="flex gap-1 md:gap-2 mt-2">
                {["J","F","M","A","M","J","J","A","S","O","N","D"].map(m => (
                  <div key={m} className="flex-1 text-center text-[8px] md:text-[9px] text-slate-400">{m}</div>
                ))}
              </div>
            </motion.div>

            {/* Plan Distribution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl border border-slate-100 p-4 md:p-6"
            >
              <h2 className="font-bold text-slate-900 mb-6">Plan Distribution</h2>
              <div className="space-y-4">
                {[
                  { label: "Premium Visual", pct: 48, color: "bg-brand-blue" },
                  { label: "Basic Visual", pct: 31, color: "bg-brand-purple" },
                  { label: "AI Smart", pct: 21, color: "bg-brand-cyan" },
                ].map(p => (
                  <div key={p.label}>
                    <div className="flex justify-between text-xs md:text-sm mb-1.5">
                      <span className="font-medium text-slate-700">{p.label}</span>
                      <span className="text-slate-500 font-bold">{p.pct}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${p.pct}%` }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className={`h-full rounded-full ${p.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-2 gap-3">
                <div className="text-center p-3 rounded-xl bg-slate-50">
                  <p className="text-lg md:text-xl font-bold text-slate-900">92%</p>
                  <p className="text-[10px] md:text-xs text-slate-500 mt-1">Renewal Rate</p>
                </div>
                <div className="text-center p-3 rounded-xl bg-slate-50">
                  <p className="text-lg md:text-xl font-bold text-slate-900">4.8★</p>
                  <p className="text-[10px] md:text-xs text-slate-500 mt-1">Avg. Rating</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Schools Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl border border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 md:p-6 border-b border-slate-100 gap-4">
              <h2 className="font-bold text-slate-900 text-sm md:text-base">School Management</h2>
              <button className="w-full sm:w-auto px-4 py-2 rounded-xl bg-brand-blue text-white text-xs md:text-sm font-semibold hover:bg-brand-blue/90 transition-colors">
                + Onboard School
              </button>
            </div>
            <div className="overflow-x-auto scrollbar-hide">
              <table className="w-full min-w-[800px]">
                <thead>
                  <tr className="border-b border-slate-100">
                    {["School Name", "Students", "Plan", "Status", "Revenue", "Actions"].map(h => (
                      <th key={h} className="text-left px-4 md:px-6 py-3 text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {schools.map((s) => (
                    <tr key={s.name} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="px-4 md:px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-brand-blue/10 text-brand-blue flex items-center justify-center font-bold text-xs md:text-sm flex-shrink-0">
                            {s.name.charAt(0)}
                          </div>
                          <span className="font-medium text-slate-900 text-xs md:text-sm truncate max-w-[150px] md:max-w-none">{s.name}</span>
                        </div>
                      </td>
                      <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-slate-600">{s.students.toLocaleString()}</td>
                      <td className="px-4 md:px-6 py-4">
                        <span className={`px-2 md:px-2.5 py-1 rounded-lg text-[10px] md:text-xs font-bold whitespace-nowrap ${
                          s.plan === "AI Smart" ? "bg-purple-100 text-purple-700" :
                          s.plan === "Premium" ? "bg-blue-100 text-blue-700" :
                          "bg-slate-100 text-slate-600"
                        }`}>{s.plan}</span>
                      </td>
                      <td className="px-4 md:px-6 py-4">
                        <span className={`flex items-center gap-1.5 text-[10px] md:text-xs font-semibold w-fit px-2 md:px-2.5 py-1 rounded-lg whitespace-nowrap ${s.status === "Active" ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"}`}>
                          {s.status === "Active" ? <CheckCircle className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                          {s.status}
                        </span>
                      </td>
                      <td className="px-4 md:px-6 py-4 text-xs md:text-sm font-semibold text-slate-900">{s.revenue}</td>
                      <td className="px-4 md:px-6 py-4">
                        <button className="text-brand-blue text-xs md:text-sm font-semibold hover:underline">Manage</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
