"use client";
import React, { useState } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { motion } from "framer-motion";
import {
  LayoutDashboard, BookOpen, Trophy, Play,
  BarChart3, HelpCircle, CheckCircle,
} from "lucide-react";

const navItems = [
  { label: "My Learning", href: "/student", icon: LayoutDashboard },
  { label: "Subjects", href: "/student/subjects", icon: BookOpen },
  { label: "Achievements", href: "/student/achievements", icon: Trophy },
  { label: "Quizzes", href: "/student/quizzes", icon: HelpCircle },
  { label: "Progress", href: "/student/progress", icon: BarChart3 },
];

const subjects = [
  { name: "Mathematics", icon: "📐", completion: 72, nextLesson: "Chapter 3: Quadratic Equations", color: "from-blue-500 to-cyan-400" },
  { name: "Science", icon: "🔬", completion: 55, nextLesson: "Chapter 2: Cell Division 3D", color: "from-green-500 to-emerald-400" },
  { name: "English", icon: "📖", completion: 88, nextLesson: "Chapter 5: Creative Writing", color: "from-purple-500 to-pink-400" },
  { name: "Social Studies", icon: "🌍", completion: 40, nextLesson: "Chapter 2: Ancient Civilizations", color: "from-orange-500 to-amber-400" },
  { name: "Computer Science", icon: "💻", completion: 95, nextLesson: "Chapter 8: Algorithms", color: "from-indigo-500 to-blue-400" },
];

const continueItems = [
  { title: "Linear Equations – Motion Visual", subject: "Math", type: "2D", progress: 65, duration: "12 min" },
  { title: "Human Circulatory System 3D", subject: "Science", type: "3D", progress: 30, duration: "18 min" },
  { title: "World War II Interactive Timeline", subject: "History", type: "3D", progress: 80, duration: "8 min" },
];

export default function StudentPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar 
        title="DE Student" 
        subtitle="Visual Learning Hub" 
        navItems={navItems} 
        accentColor="from-brand-purple to-pink-500" 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <DashboardHeader 
          title="My Learning" 
          subtitle="Welcome back, Aryan! 🔥 14-day streak" 
          userName="Aryan Singh" 
          userAvatar="https://i.pravatar.cc/80?img=11" 
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        <main className="flex-1 p-4 md:p-8 space-y-8 overflow-y-auto">

          {/* XP & Streak Banner */}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan rounded-2xl p-6 text-white flex flex-col sm:flex-row gap-6 items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-white/20 flex items-center justify-center text-2xl md:text-3xl shadow-lg">🎯</div>
              <div>
                <p className="text-white/70 text-[10px] md:text-sm font-medium uppercase tracking-wider">Total XP Earned</p>
                <p className="text-2xl md:text-4xl font-bold">4,820 XP</p>
              </div>
            </div>
            <div className="flex gap-4 md:gap-6">
              {[
                { icon: "🔥", label: "14", sub: "Day Streak" },
                { icon: "🏆", label: "12", sub: "Badges" },
                { icon: "⭐", label: "Level 8", sub: "Scholar" },
              ].map(s => (
                <div key={s.sub} className="text-center">
                  <p className="text-xl md:text-2xl mb-1">{s.icon}</p>
                  <p className="font-bold text-base md:text-lg leading-none">{s.label}</p>
                  <p className="text-white/60 text-[10px]">{s.sub}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Continue Learning */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h2 className="font-bold text-slate-900 text-lg mb-4">Continue Learning</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {continueItems.map((item) => (
                <div key={item.title} className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
                  <div className="h-32 bg-gradient-to-br from-slate-800 to-slate-900 relative flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 text-white fill-white" />
                    </div>
                    <span className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-white/10 text-white text-[10px] font-bold border border-white/20">{item.type}</span>
                    <span className="absolute bottom-3 left-3 text-white/60 text-[10px]">{item.duration} remaining</span>
                  </div>
                  <div className="p-4">
                    <p className="font-semibold text-slate-900 text-sm mb-1 leading-snug">{item.title}</p>
                    <p className="text-xs text-slate-500 mb-3">{item.subject}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-blue rounded-full" style={{ width: `${item.progress}%` }} />
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium">{item.progress}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Subjects Grid */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h2 className="font-bold text-slate-900 text-lg mb-4">My Subjects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {subjects.map(s => (
                <div key={s.name} className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-lg transition-shadow cursor-pointer group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-2xl shadow-lg`}>{s.icon}</div>
                    <div>
                      <p className="font-bold text-slate-900">{s.name}</p>
                      <p className="text-xs text-slate-500">{s.completion}% complete</p>
                    </div>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-3">
                    <div className={`h-full rounded-full bg-gradient-to-r ${s.color}`} style={{ width: `${s.completion}%` }} />
                  </div>
                  <p className="text-xs text-slate-500 truncate">Next: {s.nextLesson}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Badges */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white rounded-2xl border border-slate-100 p-6">
            <h2 className="font-bold text-slate-900 mb-5">Recent Achievements</h2>
            <div className="flex gap-3 md:gap-4 flex-wrap">
              {["🥇 Math Master", "🔬 Science Explorer", "📖 Book Worm", "🔥 Streak Legend", "⚡ Quiz Champion", "🌟 Top Scorer"].map(badge => (
                <div key={badge} className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-full bg-gradient-to-r from-slate-900 to-slate-700 text-white text-[10px] md:text-sm font-semibold shadow-lg">
                  <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-brand-cyan" />
                  {badge}
                </div>
              ))}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
