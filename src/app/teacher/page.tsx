"use client";
import Sidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Video, BookOpen, HelpCircle, Users,
  BarChart3, Calendar, Upload, Mic, Play, CheckCircle,
} from "lucide-react";

const navItems = [
  { label: "Studio Home", href: "/teacher", icon: LayoutDashboard },
  { label: "My Chapters", href: "/teacher/chapters", icon: BookOpen },
  { label: "Upload Content", href: "/teacher/upload", icon: Upload },
  { label: "Quizzes", href: "/teacher/quizzes", icon: HelpCircle },
  { label: "Assignments", href: "/teacher/assignments", icon: Calendar },
  { label: "Live Classes", href: "/teacher/live", icon: Video },
  { label: "Voice Lessons", href: "/teacher/voice", icon: Mic },
  { label: "My Students", href: "/teacher/students", icon: Users },
  { label: "Analytics", href: "/teacher/analytics", icon: BarChart3 },
];

const chapters = [
  { title: "Chapter 1 – Introduction to Algebra", lessons: 6, type: "2D", completion: 92, status: "Published" },
  { title: "Chapter 2 – Linear Equations", lessons: 8, type: "2D + 3D", completion: 78, status: "Published" },
  { title: "Chapter 3 – Quadratic Equations", lessons: 7, type: "2D", completion: 65, status: "Published" },
  { title: "Chapter 4 – Coordinate Geometry", lessons: 5, type: "3D", completion: 40, status: "Draft" },
  { title: "Chapter 5 – Trigonometry", lessons: 9, type: "2D + Quiz", completion: 0, status: "Draft" },
];

export default function TeacherPage() {
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar title="Teacher Studio" subtitle="Content Creation Hub" navItems={navItems} accentColor="from-cyan-500 to-blue-600" />
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader title="Teacher Studio" subtitle="Mathematics · Class 9 & 10" userName="Mr. Arjun Patel" />
        <main className="flex-1 p-8 space-y-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCard title="Total Lessons" value="35" change="+5" icon={Video} iconColor="bg-cyan-500" delay={0} />
            <StatCard title="Students" value="240" icon={Users} iconColor="bg-brand-blue" delay={0.1} />
            <StatCard title="Avg. Score" value="78.4%" change="+6%" icon={BarChart3} iconColor="bg-green-500" delay={0.2} />
            <StatCard title="Pending Quizzes" value="3" icon={HelpCircle} iconColor="bg-orange-500" delay={0.3} />
          </div>

          {/* Upload Zone */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 border border-slate-700">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="text-xl font-bold text-white mb-2">Upload New Content</h2>
                <p className="text-slate-400 text-sm">Add 2D videos, 3D simulations, voice-over lessons, or quizzes to your chapters.</p>
              </div>
              <div className="flex gap-3 flex-wrap">
                {[
                  { label: "2D Video", icon: Video, color: "bg-brand-blue" },
                  { label: "3D Model", icon: Play, color: "bg-brand-purple" },
                  { label: "Voice Lesson", icon: Mic, color: "bg-brand-cyan" },
                  { label: "Quiz", icon: HelpCircle, color: "bg-orange-500" },
                ].map(b => (
                  <button key={b.label} className={`flex items-center gap-2 px-5 py-3 rounded-xl ${b.color} text-white font-semibold text-sm hover:opacity-90 transition-opacity`}>
                    <b.icon className="w-4 h-4" />
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Chapters */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="font-bold text-slate-900">Chapter Management</h2>
              <button className="px-4 py-2 rounded-xl bg-brand-blue text-white text-sm font-semibold">+ New Chapter</button>
            </div>
            <div className="divide-y divide-slate-50">
              {chapters.map((ch, i) => (
                <div key={ch.title} className="flex items-center gap-4 p-5 hover:bg-slate-50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center font-bold text-sm flex-shrink-0">{i + 1}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-slate-900 text-sm truncate">{ch.title}</p>
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold flex-shrink-0 ${ch.status === "Published" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{ch.status}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span>{ch.lessons} lessons</span>
                      <span>·</span>
                      <span className="px-2 py-0.5 rounded bg-slate-100 font-medium">{ch.type}</span>
                    </div>
                    {ch.completion > 0 && (
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-brand-blue rounded-full" style={{ width: `${ch.completion}%` }} />
                        </div>
                        <span className="text-[10px] text-slate-500">{ch.completion}% viewed</span>
                      </div>
                    )}
                  </div>
                  <button className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 flex-shrink-0">Edit</button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Student Performance */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="bg-white rounded-2xl border border-slate-100 p-6">
            <h2 className="font-bold text-slate-900 mb-6">Top Performing Students</h2>
            <div className="space-y-3">
              {[
                { name: "Aryan Singh", score: 96, streak: 14 },
                { name: "Priya Mehta", score: 92, streak: 21 },
                { name: "Karan Sharma", score: 89, streak: 7 },
                { name: "Sneha Rao", score: 85, streak: 10 },
              ].map((s, i) => (
                <div key={s.name} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-white font-bold text-xs ${["bg-yellow-500", "bg-slate-400", "bg-orange-600", "bg-slate-300"][i]}`}>{i + 1}</div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900 text-sm">{s.name}</p>
                    <p className="text-xs text-slate-500">🔥 {s.streak} day streak</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 rounded-full" style={{ width: `${s.score}%` }} />
                    </div>
                    <span className="text-sm font-bold text-slate-700">{s.score}%</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
