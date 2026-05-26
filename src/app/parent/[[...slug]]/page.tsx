"use client";
import React, { useState, use } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";
import { motion } from "framer-motion";
import {
  LayoutDashboard, BookOpen, BarChart3, Clock,
  Trophy, Bell, Calendar, CheckCircle, AlertCircle, Play,
  ArrowRight, ShieldCheck, Mail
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

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export default function ParentPage({ params }: PageProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const currentSlug = slug?.[0];

  const renderContent = () => {
    switch (currentSlug) {
      case "subjects":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">Aryan&apos;s Curriculum</h2>
              <p className="text-sm text-slate-500">Overview of active digital subjects and overall completion.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {performanceData.map((data) => (
                <div key={data.subject} className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-bold text-slate-800 text-base">{data.subject}</h4>
                    <span className="text-xs font-bold text-slate-500">Watch: {data.watchTime}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
                    <div className="h-full bg-brand-blue rounded-full" style={{ width: `${data.score}%` }} />
                  </div>
                  <div className="flex justify-between items-center text-xs font-semibold text-slate-400">
                    <span>Performance: <span className="text-brand-purple">{data.score}%</span></span>
                    <span>Status: {data.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case "attendance":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">Class Attendance Log</h2>
              <p className="text-sm text-slate-500">Monthly breakdown of student classroom sign-ins.</p>
            </div>
            <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <span className="font-bold text-slate-800 text-base">Aryan Singh &apos;s Log</span>
                <span className="text-sm font-black text-green-600">94% Present Rate</span>
              </div>
              <p className="text-xs text-slate-400 font-medium">No unauthorized absences reported this month. Keep up the high study frequency!</p>
            </div>
          </motion.div>
        );

      case "assignments":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">Homework Submissions</h2>
              <p className="text-sm text-slate-500">Assigned visual lesson homework worksheets and grades.</p>
            </div>
            <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-xl bg-green-500/10 text-green-600 flex items-center justify-center font-bold">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">Linear Equations Practice sheet</h4>
                  <p className="text-xs text-slate-400 font-medium">Graded: A · Completed on time</p>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case "reports":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">Monthly Progress Reports</h2>
              <p className="text-sm text-slate-500">Download dynamic academic syllabus reports signed by teachers.</p>
            </div>
            <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Monthly Progress Report (May 2026)</h4>
                  <p className="text-xs text-slate-400 font-medium">Generated: May 25, 2026</p>
                </div>
                <button className="px-4 py-2 bg-brand-purple text-white text-xs font-bold rounded-xl shadow-md">
                  Download PDF
                </button>
              </div>
            </div>
          </motion.div>
        );

      case "notifications":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">Notifications</h2>
              <p className="text-sm text-slate-500">System alerts and direct school updates.</p>
            </div>
            <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex gap-3">
                <Bell className="w-5 h-5 text-brand-purple" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Homework Deadline Reminder</h4>
                  <p className="text-xs text-slate-500 mt-1">Science Chapter 2 Mitochondria 3D model homework is due tomorrow.</p>
                </div>
              </div>
            </div>
          </motion.div>
        );

      default:
        return (
          <>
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
                className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 shadow-sm"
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
                className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm"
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
              className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm"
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
                    <span className="text-xs font-bold text-brand-blue hover:underline whitespace-nowrap self-end sm:self-auto cursor-pointer" onClick={() => window.location.href = "/parent/reports"}>View Details</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        );
    }
  };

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
          title={
            currentSlug === "subjects" ? "Aryan's Curriculum" :
            currentSlug === "attendance" ? "Attendance log" :
            currentSlug === "assignments" ? "Worksheet Grades" :
            currentSlug === "reports" ? "PDF Progress Reports" :
            currentSlug === "notifications" ? "Direct Updates" :
            "Parent Dashboard"
          }
          subtitle={
            currentSlug === "subjects" ? "Syllabus tracking" :
            currentSlug === "attendance" ? "Class attendance history" :
            currentSlug === "assignments" ? "Auto-graded digital homework" :
            currentSlug === "reports" ? "Official progress reports signed" :
            currentSlug === "notifications" ? "Alerts and deadlines log" :
            "Monitoring Aryan Singh's Progress"
          }
          userName="Rahul Mehra"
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
