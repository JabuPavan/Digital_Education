"use client";
import React, { useState } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, Calendar,
  BarChart3, Settings, Video, ClipboardList, CheckCircle,
} from "lucide-react";

const navItems = [
  { label: "Overview", href: "/school-admin", icon: LayoutDashboard },
  { label: "Teachers", href: "/school-admin/teachers", icon: GraduationCap },
  { label: "Students", href: "/school-admin/students", icon: Users },
  { label: "Subjects", href: "/school-admin/subjects", icon: BookOpen },
  { label: "Timetable", href: "/school-admin/timetable", icon: Calendar },
  { label: "Video Access", href: "/school-admin/content", icon: Video },
  { label: "Reports", href: "/school-admin/reports", icon: BarChart3 },
  { label: "Parents", href: "/school-admin/parents", icon: ClipboardList },
  { label: "Settings", href: "/school-admin/settings", icon: Settings },
];

const subjects = [
  { name: "Mathematics", teacher: "Mr. Arjun Patel", classes: 8, completion: 72 },
  { name: "Science", teacher: "Ms. Priya Nair", classes: 8, completion: 85 },
  { name: "English", teacher: "Ms. Kavitha Rao", classes: 8, completion: 60 },
  { name: "Social Studies", teacher: "Mr. Suresh Kumar", classes: 6, completion: 45 },
  { name: "Computer Science", teacher: "Mr. Vikram S.", classes: 4, completion: 90 },
];

const teachers = [
  { name: "Mr. Arjun Patel", subject: "Mathematics", classes: 8, students: 240, avatar: "A" },
  { name: "Ms. Priya Nair", subject: "Science", classes: 8, students: 240, avatar: "P" },
  { name: "Ms. Kavitha Rao", subject: "English", classes: 8, students: 240, avatar: "K" },
  { name: "Mr. Suresh Kumar", subject: "Social Studies", classes: 6, students: 180, avatar: "S" },
];

export default function SchoolAdminPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar 
        title="School Admin" 
        subtitle="Delhi Public School" 
        navItems={navItems} 
        accentColor="from-blue-600 to-indigo-600" 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <DashboardHeader 
          title="School Overview" 
          subtitle="Delhi Public School · 2024-25" 
          userName="Dr. Priya Sharma" 
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        <main className="flex-1 p-4 md:p-8 space-y-8 overflow-y-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            <StatCard title="Total Students" value="1,240" change="+8%" icon={Users} iconColor="bg-blue-600" delay={0} />
            <StatCard title="Teachers" value="48" icon={GraduationCap} iconColor="bg-indigo-600" delay={0.1} />
            <StatCard title="Active Subjects" value="5" icon={BookOpen} iconColor="bg-cyan-500" delay={0.2} />
            <StatCard title="Avg. Completion" value="70.4%" change="+12%" icon={BarChart3} iconColor="bg-green-500" delay={0.3} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 overflow-hidden">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 md:p-6 border-b border-slate-100 gap-4">
                <h2 className="font-bold text-slate-900">Subject Completion Rate</h2>
                <button className="w-full sm:w-auto px-4 py-2 rounded-xl bg-brand-blue text-white text-xs md:text-sm font-semibold whitespace-nowrap">+ Activate Subject</button>
              </div>
              <div className="p-4 md:p-6 space-y-5">
                {subjects.map(s => (
                  <div key={s.name}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="min-w-0 flex-1 pr-4">
                        <p className="font-semibold text-slate-900 text-sm truncate">{s.name}</p>
                        <p className="text-[10px] md:text-xs text-slate-500 truncate">{s.teacher} · {s.classes} classes</p>
                      </div>
                      <span className="text-xs md:text-sm font-bold text-slate-700">{s.completion}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${s.completion}%` }} transition={{ duration: 0.8, delay: 0.5 }} className="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-purple" />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-white rounded-2xl border border-slate-100 p-4 md:p-6 flex flex-col gap-3">
              <h2 className="font-bold text-slate-900 mb-1">Quick Actions</h2>
              {[
                { label: "Add New Student", icon: Users, color: "bg-blue-100 text-blue-600" },
                { label: "Add New Teacher", icon: GraduationCap, color: "bg-indigo-100 text-indigo-600" },
                { label: "Upload Timetable", icon: Calendar, color: "bg-cyan-100 text-cyan-600" },
                { label: "Generate Report", icon: BarChart3, color: "bg-green-100 text-green-600" },
                { label: "Manage Parents", icon: ClipboardList, color: "bg-orange-100 text-orange-600" },
              ].map(a => (
                <button key={a.label} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors text-left">
                  <div className={`w-8 h-8 md:w-9 md:h-9 rounded-lg ${a.color} flex items-center justify-center flex-shrink-0`}><a.icon className="w-4 h-4" /></div>
                  <span className="text-xs md:text-sm font-medium text-slate-700 truncate">{a.label}</span>
                </button>
              ))}
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
            <div className="flex items-center justify-between p-4 md:p-6 border-b border-slate-100">
              <h2 className="font-bold text-slate-900 text-sm md:text-base">Teacher Management</h2>
              <button className="px-3 md:px-4 py-2 rounded-xl border border-slate-200 text-xs md:text-sm font-semibold text-slate-700 hover:bg-slate-50">View All</button>
            </div>
            <div className="overflow-x-auto scrollbar-hide">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-slate-100">
                    {["Teacher", "Subject", "Classes", "Students", "Status"].map(h => (
                      <th key={h} className="text-left px-4 md:px-6 py-3 text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {teachers.map(t => (
                    <tr key={t.name} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="px-4 md:px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 md:w-9 md:h-9 rounded-xl bg-gradient-to-br from-brand-blue to-brand-purple text-white flex items-center justify-center font-bold text-xs md:text-sm flex-shrink-0">{t.avatar}</div>
                          <span className="font-medium text-slate-900 text-xs md:text-sm truncate max-w-[120px] md:max-w-none">{t.name}</span>
                        </div>
                      </td>
                      <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-slate-600">{t.subject}</td>
                      <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-slate-600">{t.classes}</td>
                      <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-slate-600">{t.students}</td>
                      <td className="px-4 md:px-6 py-4">
                        <span className="flex items-center gap-1.5 text-[10px] md:text-xs font-semibold w-fit px-2 md:px-2.5 py-1 rounded-lg bg-green-50 text-green-700"><CheckCircle className="w-3 h-3" />Active</span>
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
