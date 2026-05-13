"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { TrendingUp, Users, BookOpen, Award } from "lucide-react";

const stats = [
  { label: "Active Students", value: "2,847", change: "+12%", icon: Users, color: "text-brand-blue" },
  { label: "Lessons Completed", value: "14,392", change: "+28%", icon: BookOpen, color: "text-brand-purple" },
  { label: "Avg. Score", value: "84.2%", change: "+6%", icon: TrendingUp, color: "text-brand-cyan" },
  { label: "Badges Earned", value: "6,120", change: "+41%", icon: Award, color: "text-orange-500" },
];

const barData = [60, 45, 80, 70, 90, 65, 88, 72, 95, 60, 78, 85];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function AnalyticsPreview() {
  return (
    <section id="analytics" className="py-28 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-cyan/10 text-brand-cyan text-xs font-bold uppercase tracking-widest mb-4">
            Analytics Dashboard
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Data-Driven <span className="text-gradient">Education Insights</span>
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Powerful analytics for admins, teachers, and parents — all in one unified platform.
          </p>
        </motion.div>

        {/* Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl overflow-hidden"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-8 py-5 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="bg-white p-0.5 rounded-lg border border-slate-100 shadow-sm relative w-8 h-8 overflow-hidden">
                <Image src="/DE_Logo.png" alt="DE Logo" fill className="object-contain" />
              </div>
              <span className="font-bold text-slate-900">DE Dashboard Analytics</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs text-slate-500 font-medium">Live Data</span>
            </div>
          </div>

          <div className="p-8">
            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-100"
                >
                  <div className="flex items-center justify-between mb-3">
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-0.5 rounded-full">{stat.change}</span>
                  </div>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Bar Chart */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold text-slate-900">Monthly Learning Activity</h3>
                  <p className="text-xs text-slate-500 mt-1">Lesson completions across all schools</p>
                </div>
                <div className="flex gap-2">
                  {["2D", "3D", "Quiz"].map((l, i) => (
                    <span key={l} className={`px-3 py-1 rounded-lg text-xs font-bold ${i === 0 ? "bg-brand-blue text-white" : "text-slate-400 bg-white border border-slate-100"}`}>{l}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-end gap-2 h-32">
                {barData.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.05 }}
                    className="flex-1 rounded-t-lg bg-gradient-to-t from-brand-blue to-brand-purple opacity-80 hover:opacity-100 transition-opacity"
                    style={{ alignSelf: "flex-end" }}
                  />
                ))}
              </div>
              <div className="flex gap-2 mt-2">
                {months.map(m => (
                  <div key={m} className="flex-1 text-center text-[9px] text-slate-400 font-medium">{m}</div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
