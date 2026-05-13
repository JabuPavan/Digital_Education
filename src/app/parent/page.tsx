"use client";
import Sidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";
import { motion } from "framer-motion";
import {
  LayoutDashboard, BookOpen, BarChart3, Clock,
  Trophy, Bell, Calendar, CheckCircle, AlertCircle, Play
} from "lucide-react";

const navItems = [
  { label: "Child Progress", href: "/parent", icon: LayoutDashboard },
  { label: "Subjects", href: "/parent/subjects", icon: BookOpen },
  { label: "Attendance", href: "/parent/attendance", icon: Calendar },
  { label: "Assignments", href: "/parent/assignments", icon: CheckCircle },
  { label: "Reports", href: "/parent/reports", icon: BarChart3 },
  { label: "Notifications", href: "/parent/notifications", icon: Bell },
];

const performanceData = [
  { subject: "Mathematics", score: 88, watchTime: "12h 30m", status: "Improving" },
  { subject: "Science", score: 75, watchTime: "8h 45m", status: "Needs Attention" },
  { subject: "English", score: 92, watchTime: "10h 15m", status: "Excellent" },
  { subject: "Social Studies", score: 82, watchTime: "6h 20m", status: "Steady" },
  { subject: "Computer Science", score: 95, watchTime: "4h 10m", status: "Excellent" },
];

import { useState } from "react";

export default function ParentPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar
        title="Parent Portal"
        subtitle="DE Progress Tracker"
        navItems={navItems}
        accentColor="from-brand-purple to-brand-blue"
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <DashboardHeader
          title="Parent Dashboard"
          subtitle="Monitoring Aryan Singh's Progress"
          userName="Rahul Mehra"
          userAvatar="https://i.pravatar.cc/80?img=12"
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <main className="flex-1 p-4 md:p-8 space-y-8 overflow-y-auto">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCard title="Total Watch Time" value="41h 50m" change="+12%" icon={Clock} iconColor="bg-brand-blue" delay={0} />
            <StatCard title="Avg. Score" value="86.4%" change="+4%" icon={BarChart3} iconColor="bg-brand-purple" delay={0.1} />
            <StatCard title="Homework Done" value="18/20" change="+2" icon={CheckCircle} iconColor="bg-green-500" delay={0.2} />
            <StatCard title="Attendance" value="94%" change="-1%" changePositive={false} icon={Calendar} iconColor="bg-orange-500" delay={0.3} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Subject Performance */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-6"
            >
              <h2 className="font-bold text-slate-900 mb-6">Subject-wise Performance</h2>
              <div className="space-y-6">
                {performanceData.map((data, i) => (
                  <div key={data.subject} className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-bold text-slate-700">{data.subject}</span>
                      <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                        data.status === "Excellent" ? "bg-green-100 text-green-700" :
                        data.status === "Improving" ? "bg-blue-100 text-blue-700" :
                        data.status === "Needs Attention" ? "bg-red-100 text-red-700" :
                        "bg-slate-100 text-slate-600"
                      }`}>{data.status}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${data.score}%` }}
                          transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                          className={`h-full rounded-full ${data.score > 80 ? "bg-green-500" : data.score > 70 ? "bg-brand-blue" : "bg-red-500"}`}
                        />
                      </div>
                      <span className="text-sm font-bold text-slate-600">{data.score}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Weekly Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl border border-slate-100 p-6"
            >
              <h2 className="font-bold text-slate-900 mb-6">Weekly Activity</h2>
              <div className="space-y-4">
                {[
                  { day: "Mon", time: "2h 30m" },
                  { day: "Tue", time: "3h 15m" },
                  { day: "Wed", time: "1h 45m" },
                  { day: "Thu", time: "4h 00m" },
                  { day: "Fri", time: "2h 10m" },
                ].map((act, i) => (
                  <div key={act.day} className="flex items-center gap-4">
                    <span className="w-8 text-xs font-bold text-slate-400">{act.day}</span>
                    <div className="flex-1 h-3 bg-slate-50 rounded-lg overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(parseInt(act.time) / 5) * 100}%` }}
                        transition={{ duration: 1, delay: 0.6 + i * 0.1 }}
                        className="h-full bg-brand-purple/40"
                      />
                    </div>
                    <span className="text-xs font-medium text-slate-500">{act.time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase mb-2">Next Milestone</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center text-white">
                    <Trophy className="w-4 h-4" />
                  </div>
                  <p className="text-sm font-bold text-slate-800">15-Day Streak</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl border border-slate-100 overflow-hidden"
          >
            <div className="p-4 md:p-6 border-b border-slate-100">
              <h2 className="font-bold text-slate-900">Recent Learning Activity</h2>
            </div>
            <div className="divide-y divide-slate-50">
              {[
                { activity: "Completed 'Human Anatomy 3D'", subject: "Science", time: "2 hours ago", icon: BookOpen, color: "bg-green-500" },
                { activity: "Earned 'Quiz Master' Badge", subject: "Math", time: "5 hours ago", icon: Trophy, color: "bg-yellow-500" },
                { activity: "Started 'Ancient Civilizations'", subject: "History", time: "Yesterday", icon: Play, color: "bg-brand-blue" },
                { activity: "Low score in 'Fraction Quiz'", subject: "Math", time: "2 days ago", icon: AlertCircle, color: "bg-red-500" },
              ].map((item, i) => (
                <div key={i} className="p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 hover:bg-slate-50 transition-colors">
                  <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center text-white flex-shrink-0`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{item.activity}</p>
                    <p className="text-xs text-slate-500">{item.subject} · {item.time}</p>
                  </div>
                  <button className="text-xs font-bold text-brand-blue hover:underline whitespace-nowrap self-end sm:self-auto">View Details</button>
                </div>
              ))}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
