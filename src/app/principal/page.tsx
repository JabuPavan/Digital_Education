"use client";
import Sidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, 
  Settings, Bell, Calendar, BarChart3, Shield, 
  Video, Play, CheckCircle, AlertCircle, TrendingUp,
  Lock, Unlock, Power, ArrowUpRight
} from "lucide-react";

import { useState } from "react";
import SyllabusActivationModal from "@/components/dashboard/SyllabusActivationModal";
import TeacherPermissionsPanel from "@/components/dashboard/TeacherPermissionsPanel";

const navItems = [
  { label: "Overview", href: "/principal", icon: LayoutDashboard },
  { label: "Classrooms", href: "/principal/classrooms", icon: Users },
  { label: "Teacher Access", href: "/principal/teachers", icon: Shield },
  { label: "Video Syllabus", href: "/principal/syllabus", icon: Video },
  { label: "Analytics", href: "/principal/analytics", icon: BarChart3 },
  { label: "Institution", href: "/principal/settings", icon: Settings },
];

const classrooms = [
  { name: "Grade 10-A", teacher: "Dr. Sharma", engagement: 92, status: "Active", students: 34 },
  { name: "Grade 9-C", teacher: "Ms. Iyer", engagement: 78, status: "Active", students: 28 },
  { name: "Grade 12-B", teacher: "Mr. Khanna", engagement: 85, status: "Active", students: 31 },
  { name: "Grade 8-D", teacher: "Mrs. Das", engagement: 64, status: "Attention", students: 25 },
];

const activityData = [
  { day: "Mon", activity: 85, attendance: 96 },
  { day: "Tue", activity: 92, attendance: 94 },
  { day: "Wed", activity: 78, attendance: 95 },
  { day: "Thu", activity: 95, attendance: 97 },
  { day: "Fri", activity: 88, attendance: 93 },
];

export default function PrincipalDashboard() {
  const [isSyllabusModalOpen, setIsSyllabusModalOpen] = useState(false);
  const [isPermissionsPanelOpen, setIsPermissionsPanelOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <SyllabusActivationModal 
        isOpen={isSyllabusModalOpen} 
        onClose={() => setIsSyllabusModalOpen(false)} 
      />
      <TeacherPermissionsPanel 
        isOpen={isPermissionsPanelOpen} 
        onClose={() => setIsPermissionsPanelOpen(false)} 
      />
      
      <Sidebar
        title="Principal Office"
        subtitle="School Intelligence"
        navItems={navItems}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <DashboardHeader
          title="Principal Dashboard"
          subtitle="Enterprise Education Management"
          userName="Dr. Vikram Sethi"
          userAvatar="https://i.pravatar.cc/80?img=68"
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <main className="flex-1 p-4 md:p-8 space-y-8 overflow-y-auto">
          {/* Futuristic Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard title="Total Students" value="1,284" change="+14" icon={Users} iconColor="bg-brand-blue" delay={0} />
            <StatCard title="Active Teachers" value="86" change="+2" icon={GraduationCap} iconColor="bg-brand-purple" delay={0.1} />
            <StatCard title="Total Classrooms" value="42" change="Steady" icon={LayoutDashboard} iconColor="bg-brand-cyan" delay={0.2} />
            <StatCard title="Platform Uptime" value="99.9%" change="Optimal" icon={Power} iconColor="bg-green-500" delay={0.3} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Classroom Intelligence Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-2 glass rounded-3xl p-4 md:p-8 border border-white/50 shadow-premium"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                  <h2 className="text-lg md:text-xl font-bold text-slate-900">Daily Learning Activity</h2>
                  <p className="text-xs md:text-sm text-slate-500">Student engagement vs Attendance</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-brand-blue" />
                    <span className="text-[10px] md:text-xs font-medium text-slate-600">Activity</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-brand-purple" />
                    <span className="text-[10px] md:text-xs font-medium text-slate-600">Attendance</span>
                  </div>
                </div>
              </div>

              <div className="flex items-end justify-between h-40 md:h-48 gap-2 md:gap-4 px-2 md:px-4">
                {activityData.map((data, i) => (
                  <div key={data.day} className="flex-1 flex flex-col items-center gap-3">
                    <div className="w-full flex items-end gap-1.5 h-full">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${data.activity}%` }}
                        transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                        className="flex-1 bg-gradient-to-t from-brand-blue/80 to-brand-blue rounded-t-lg relative group"
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {data.activity}% Engagement
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${data.attendance}%` }}
                        transition={{ duration: 1, delay: 0.6 + i * 0.1 }}
                        className="flex-1 bg-gradient-to-t from-brand-purple/80 to-brand-purple rounded-t-lg relative group"
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {data.attendance}% Attendance
                        </div>
                      </motion.div>
                    </div>
                    <span className="text-xs font-bold text-slate-400">{data.day}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* School Subscription Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-brand-blue to-indigo-700 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-white/10 rounded-full -mr-24 md:-mr-32 -mt-24 md:-mt-32 blur-3xl" />
              <div className="relative z-10 space-y-4 md:space-y-6">
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl">
                    <Shield className="w-6 h-6" />
                  </div>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">Enterprise Plan</span>
                </div>
                <div>
                  <p className="text-white/70 text-sm mb-1">Current Status</p>
                  <h3 className="text-2xl font-bold">DE Advanced Plus</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Active Licenses</span>
                    <span className="font-bold">1,500 / 2,000</span>
                  </div>
                  <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="w-3/4 h-full bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
                  </div>
                </div>
                <div className="pt-4 flex items-center justify-between">
                  <div>
                    <p className="text-white/70 text-[10px] uppercase">Expires In</p>
                    <p className="font-bold">284 Days</p>
                  </div>
                  <button className="bg-white text-brand-blue px-6 py-2.5 rounded-xl font-bold text-sm hover:scale-105 transition-transform shadow-lg">
                    Manage Plan
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Active Classrooms & Video Syllabus */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-3xl border border-slate-100 p-4 md:p-8 shadow-sm"
            >
              <div className="flex justify-between items-center mb-6 md:mb-8">
                <h2 className="text-lg md:text-xl font-bold text-slate-900">Classroom Intelligence</h2>
                <button className="text-brand-blue text-xs md:text-sm font-bold hover:underline">View All Units</button>
              </div>
              <div className="space-y-3 md:space-y-4">
                {classrooms.map((cls, i) => (
                  <div key={cls.name} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-2xl border border-slate-50 hover:border-brand-blue/20 hover:bg-slate-50/50 transition-all group gap-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 md:w-12 h-10 md:h-12 rounded-xl flex items-center justify-center text-white shadow-lg ${
                        cls.status === "Active" ? "bg-gradient-to-br from-brand-blue to-brand-purple" : "bg-gradient-to-br from-orange-400 to-red-500"
                      }`}>
                        <Users className="w-5 md:w-6 h-5 md:h-6" />
                      </div>
                      <div>
                        <p className="text-sm md:text-base font-bold text-slate-900">{cls.name}</p>
                        <p className="text-[10px] md:text-xs text-slate-500">{cls.teacher} · {cls.students} Students</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6">
                      <div className="text-left sm:text-right">
                        <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Engagement</p>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs md:text-sm font-bold ${cls.engagement > 80 ? "text-green-500" : "text-orange-500"}`}>
                            {cls.engagement}%
                          </span>
                          <div className="w-12 md:w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${cls.engagement > 80 ? "bg-green-500" : "bg-orange-500"}`} 
                              style={{ width: `${cls.engagement}%` }}
                            />
                          </div>
                        </div>
                      </div>
                      <button className="p-2 rounded-lg text-slate-400 hover:text-brand-blue hover:bg-brand-blue/10 transition-colors">
                        <ArrowUpRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Video Syllabus Activation & Teacher Permissions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-white rounded-3xl border border-slate-100 p-4 md:p-8 shadow-sm flex flex-col"
            >
              <h2 className="text-lg md:text-xl font-bold text-slate-900 mb-6 md:mb-8">System Control Panel</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 flex-1">
                {/* Syllabus Control */}
                <div className="p-4 md:p-6 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-brand-cyan/10 text-brand-cyan flex items-center justify-center mb-4">
                      <Video className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2">Video Syllabus</h3>
                    <p className="text-xs text-slate-500">Deploy AI-powered video chapters to specific classes.</p>
                  </div>
                  <div className="mt-4 md:mt-6 space-y-3">
                    <div className="flex items-center justify-between text-[10px] font-bold">
                      <span className="text-slate-400">ACTIVATED UNITS</span>
                      <span className="text-brand-blue">24/30</span>
                    </div>
                    <button 
                      onClick={() => setIsSyllabusModalOpen(true)}
                      className="w-full py-3 bg-brand-blue text-white rounded-xl text-sm font-bold shadow-lg shadow-brand-blue/20 hover:scale-[1.02] transition-transform"
                    >
                      Configure Syllabus
                    </button>
                  </div>
                </div>

                {/* Permissions Control */}
                <div className="p-4 md:p-6 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-brand-purple/10 text-brand-purple flex items-center justify-center mb-4">
                      <Lock className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2">Teacher Permissions</h3>
                    <p className="text-xs text-slate-500">Manage administrative rights and classroom access.</p>
                  </div>
                  <div className="mt-4 md:mt-6 space-y-3">
                    <div className="flex items-center justify-between text-[10px] font-bold">
                      <span className="text-slate-400">ELEVATED ACCESS</span>
                      <span className="text-brand-purple">12 Teachers</span>
                    </div>
                    <button 
                      onClick={() => setIsPermissionsPanelOpen(true)}
                      className="w-full py-3 bg-white border border-brand-purple/20 text-brand-purple rounded-xl text-sm font-bold hover:bg-brand-purple hover:text-white transition-all"
                    >
                      Review Permissions
                    </button>
                  </div>
                </div>
              </div>

              {/* Instant Alert Banner */}
              <div className="mt-6 md:mt-8 p-4 rounded-2xl bg-red-50 border border-red-100 flex flex-col sm:flex-row items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0 animate-pulse">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0 text-center sm:text-left">
                  <p className="text-sm font-bold text-red-900 truncate">Attendance Anomaly Detected</p>
                  <p className="text-xs text-red-600">Grade 8-D shows a 15% drop in attendance today.</p>
                </div>
                <button className="text-xs font-bold text-red-700 hover:underline w-full sm:w-auto">Investigate</button>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
