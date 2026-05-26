"use client";
import React, { useState, use } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Video, BookOpen, HelpCircle, Users,
  BarChart3, Calendar, Upload, Mic, Play, ArrowRight,
  Plus, Search, Edit2, CheckCircle2, AlertTriangle, FileText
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

const studentsList = [
  { name: "Aryan Singh", grade: "Class 10-A", score: 96, streak: 14, attendance: "98%" },
  { name: "Priya Mehta", grade: "Class 10-B", score: 92, streak: 21, attendance: "95%" },
  { name: "Karan Sharma", grade: "Class 10-A", score: 89, streak: 7, attendance: "90%" },
  { name: "Sneha Rao", grade: "Class 10-B", score: 85, streak: 10, attendance: "92%" },
  { name: "Vikram Malhotra", grade: "Class 9-A", score: 78, streak: 4, attendance: "88%" },
  { name: "Anjali Gupta", grade: "Class 9-B", score: 94, streak: 18, attendance: "96%" },
];

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export default function TeacherPage({ params }: PageProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const currentSlug = slug?.[0];

  const renderContent = () => {
    switch (currentSlug) {
      case "chapters":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black tracking-tight text-slate-900">Chapter Management</h2>
                <p className="text-sm text-slate-500">Create, organize, and publish video chapters or syllabus topics.</p>
              </div>
              <button className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-brand-blue text-white font-bold text-sm shadow-lg shadow-brand-blue/10">
                <Plus className="w-4 h-4" />
                New Chapter
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
              <div className="divide-y divide-slate-50">
                {chapters.map((ch, i) => (
                  <div key={ch.title} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 hover:bg-slate-50/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center font-bold text-base flex-shrink-0">
                        {i + 1}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-slate-900 text-sm md:text-base">{ch.title}</h3>
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${ch.status === "Published" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                            {ch.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-slate-400 font-medium">
                          <span>{ch.lessons} lessons</span>
                          <span>·</span>
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-500">{ch.type}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      {ch.completion > 0 && (
                        <div className="flex-1 sm:w-48">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-brand-blue rounded-full" style={{ width: `${ch.completion}%` }} />
                            </div>
                            <span className="text-[10px] text-slate-400 font-bold">{ch.completion}% viewed</span>
                          </div>
                        </div>
                      )}
                      <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors">
                        <Edit2 className="w-3.5 h-3.5" /> Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );

      case "upload":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">Upload Content</h2>
              <p className="text-sm text-slate-500">Publish new lecture videos, 3D molecular/geometric models, and audio scripts.</p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm flex flex-col items-center justify-center text-center border-dashed border-2 border-slate-200 py-16">
              <div className="w-16 h-16 rounded-3xl bg-brand-blue/10 flex items-center justify-center text-brand-blue mb-6">
                <Upload className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Drag and drop visual files</h3>
              <p className="text-xs text-slate-400 max-w-sm mb-8 font-medium">Supports MP4 lecture recordings, GLTF/OBJ 3D visual models, and high-fidelity MP3 voice notes.</p>
              <div className="flex gap-4">
                <button className="px-6 py-3 rounded-2xl bg-brand-blue text-white font-bold text-sm shadow-md shadow-brand-blue/15 hover:opacity-95 transition-opacity">
                  Browse Local Files
                </button>
                <button className="px-6 py-3 rounded-2xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-50 transition-colors">
                  Import from Drive
                </button>
              </div>
            </div>
          </motion.div>
        );

      case "quizzes":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black tracking-tight text-slate-900">Quiz Management</h2>
                <p className="text-sm text-slate-500">Create tests, auto-evaluate student scores, and distribute XP.</p>
              </div>
              <button className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-brand-blue text-white font-bold text-sm shadow-lg">
                <Plus className="w-4 h-4" />
                Create Quiz
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-slate-900 text-base">Algebra Diagnostic</h3>
                  <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2.5 py-1 rounded-full">Completed</span>
                </div>
                <div className="space-y-4 mb-6 text-xs text-slate-500 font-medium">
                  <p>Questions: 15 · Duration: 20 mins</p>
                  <p>Average Class Score: <span className="text-green-600 font-bold">88.4%</span></p>
                </div>
                <button className="w-full py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-100 transition-colors">
                  View Results Summary
                </button>
              </div>

              <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-slate-900 text-base">Trigonometry Dynamic Quiz</h3>
                  <span className="text-[10px] bg-yellow-100 text-yellow-700 font-bold px-2.5 py-1 rounded-full">Scheduled</span>
                </div>
                <div className="space-y-4 mb-6 text-xs text-slate-500 font-medium">
                  <p>Questions: 20 · Scheduled for: May 28, 10:00 AM</p>
                  <p>Registered Students: 42 Students</p>
                </div>
                <button className="w-full py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-100 transition-colors">
                  Edit Questions & Config
                </button>
              </div>
            </div>
          </motion.div>
        );

      case "assignments":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black tracking-tight text-slate-900">Assignments & Tasks</h2>
                <p className="text-sm text-slate-500">Track and grade students&apos; submissions in real-time.</p>
              </div>
              <button className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-brand-blue text-white font-bold text-sm shadow-lg">
                <Plus className="w-4 h-4" />
                Assign Homework
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 border border-slate-100">
                <FileText className="w-10 h-10 text-brand-purple" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Linear Equations Practice sheet</h4>
                  <p className="text-xs text-slate-400 font-medium">Due in: 2 days · Submissions: 18 / 42 Students</p>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case "live":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">Live Virtual Classrooms</h2>
              <p className="text-sm text-slate-500">Initiate live classes, stream smart dynamic boards, and teach interactively.</p>
            </div>

            <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden flex flex-col justify-between py-12">
              <div className="relative z-10 max-w-lg mb-8">
                <span className="px-3 py-1 rounded-full bg-red-500 text-white text-[10px] font-bold uppercase tracking-wider mb-4 inline-block">Ready to stream</span>
                <h3 className="text-2xl font-black mb-2">Molecular Dynamics & Bonding</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Broadcast your touch board lessons live to multiple student portals simultaneously with crystal-clear 3D audio.</p>
              </div>
              <button className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-brand-blue text-white font-bold text-base shadow-lg shadow-brand-blue/30 max-w-sm hover:scale-[1.02] transition-all">
                <Video className="w-5 h-5" />
                Launch Live Broadcast
              </button>
            </div>
          </motion.div>
        );

      case "voice":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">Voice Studio</h2>
              <p className="text-sm text-slate-500">Record clean educational narration or voice-overs on top of interactive 3D simulations.</p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-brand-cyan/10 text-brand-cyan flex items-center justify-center mb-6">
                <Mic className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Microphone setup ready</h3>
              <p className="text-xs text-slate-400 max-w-sm mb-6 font-medium">Record chapter stories directly and map them to standard textbooks.</p>
              <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold text-sm hover:bg-slate-800 transition-colors">
                Start Voice Recording
              </button>
            </div>
          </motion.div>
        );

      case "students":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black tracking-tight text-slate-900">My Students</h2>
                <p className="text-sm text-slate-500">Manage classroom rosters, track streaks, and review academic performance.</p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  placeholder="Search students..." 
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-slate-200 outline-none text-xs font-semibold placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50/50 text-[10px] uppercase font-bold text-slate-400 tracking-widest border-b border-slate-100">
                      <th className="px-6 py-4">Student Name</th>
                      <th className="px-6 py-4">Class/Grade</th>
                      <th className="px-6 py-4">Score</th>
                      <th className="px-6 py-4">Study Streak</th>
                      <th className="px-6 py-4">Attendance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {studentsList.map((s, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/30 transition-colors">
                        <td className="px-6 py-4 font-bold text-slate-900 text-sm">{s.name}</td>
                        <td className="px-6 py-4 text-xs font-semibold text-slate-500">{s.grade}</td>
                        <td className="px-6 py-4 text-xs font-bold text-brand-purple">{s.score}%</td>
                        <td className="px-6 py-4 text-xs text-slate-500">🔥 {s.streak} Days</td>
                        <td className="px-6 py-4 text-xs font-semibold text-green-600">{s.attendance}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        );

      case "analytics":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">Analytics & Reports</h2>
              <p className="text-sm text-slate-500">Real-time stats on lessons completed, average grades, and classroom activities.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Syllabus Progress</p>
                <p className="text-3xl font-black text-slate-900">76.8%</p>
              </div>
              <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Interactive Views</p>
                <p className="text-3xl font-black text-slate-900">1,450 Views</p>
              </div>
              <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Average Grade</p>
                <p className="text-3xl font-black text-green-600">84.2%</p>
              </div>
              <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Quizzes Conducted</p>
                <p className="text-3xl font-black text-slate-900">12 Quizzes</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm">
              <h3 className="font-bold text-slate-900 text-base mb-6">Subject Performance Curve</h3>
              <div className="h-48 flex items-end gap-4 px-2">
                {[65, 84, 78, 92, 70].map((score, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div className="text-xs font-bold text-slate-600">{score}%</div>
                    <div className="w-full bg-gradient-to-t from-brand-blue/30 to-brand-blue rounded-t-lg" style={{ height: `${score * 1.2}px` }} />
                    <div className="text-[10px] font-bold text-slate-400 truncate w-full text-center">
                      {["Math", "Science", "History", "Eng", "CS"][i]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );

      default:
        return (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
              <StatCard title="Total Lessons" value="35" change="+5" icon={Video} iconColor="bg-cyan-500" delay={0} />
              <StatCard title="Students" value="240" icon={Users} iconColor="bg-brand-blue" delay={0.1} />
              <StatCard title="Avg. Score" value="78.4%" change="+6%" icon={BarChart3} iconColor="bg-green-500" delay={0.2} />
              <StatCard title="Pending Quizzes" value="3" icon={HelpCircle} iconColor="bg-orange-500" delay={0.3} />
            </div>

            {/* Upload Zone */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 md:p-8 border border-slate-700">
              <div className="flex flex-col xl:flex-row items-center justify-between gap-6">
                <div className="text-center xl:text-left">
                  <h2 className="text-lg md:text-xl font-bold text-white mb-2">Upload New Content</h2>
                  <p className="text-slate-400 text-xs md:text-sm">Add 2D videos, 3D simulations, voice-over lessons, or quizzes to your chapters.</p>
                </div>
                <div className="flex gap-2 md:gap-3 flex-wrap justify-center">
                  {[
                    { label: "2D Video", icon: Video, color: "bg-brand-blue", slug: "upload" },
                    { label: "3D Model", icon: Play, color: "bg-brand-purple", slug: "upload" },
                    { label: "Voice Lesson", icon: Mic, color: "bg-brand-cyan", slug: "voice" },
                    { label: "Quiz", icon: HelpCircle, color: "bg-orange-500", slug: "quizzes" },
                  ].map(b => (
                    <button key={b.label} onClick={() => window.location.href = `/teacher/${b.slug}`} className={`flex items-center gap-2 px-4 md:px-5 py-2.5 md:py-3 rounded-xl ${b.color} text-white font-semibold text-xs md:text-sm hover:opacity-90 transition-opacity`}>
                      <b.icon className="w-4 h-4" />
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Chapters */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
              <div className="flex items-center justify-between p-4 md:p-6 border-b border-slate-100">
                <h2 className="font-bold text-slate-900 text-sm md:text-base">Chapter Management</h2>
                <button className="px-3 md:px-4 py-2 rounded-xl bg-brand-blue text-white text-xs md:text-sm font-semibold" onClick={() => window.location.href = "/teacher/chapters"}>+ New Chapter</button>
              </div>
              <div className="divide-y divide-slate-50">
                {chapters.map((ch, i) => (
                  <div key={ch.title} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 md:p-5 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4 w-full">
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
                      </div>
                      <button className="sm:hidden px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 flex-shrink-0" onClick={() => window.location.href = "/teacher/chapters"}>Edit</button>
                    </div>
                    {ch.completion > 0 && (
                      <div className="flex-1 w-full sm:w-48 sm:px-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-brand-blue rounded-full" style={{ width: `${ch.completion}%` }} />
                          </div>
                          <span className="text-[10px] text-slate-500 whitespace-nowrap">{ch.completion}% viewed</span>
                        </div>
                      </div>
                    )}
                    <button className="hidden sm:block px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 flex-shrink-0" onClick={() => window.location.href = "/teacher/chapters"}>Edit</button>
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
        title="Teacher Studio" 
        subtitle="Content Creation Hub" 
        navItems={navItems} 
        accentColor="from-cyan-500 to-blue-600" 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <DashboardHeader 
          title={
            currentSlug === "chapters" ? "My Chapters" :
            currentSlug === "upload" ? "Upload Center" :
            currentSlug === "quizzes" ? "Quiz Manager" :
            currentSlug === "assignments" ? "Class Assignments" :
            currentSlug === "live" ? "Live Classroom" :
            currentSlug === "voice" ? "Voice Lessons" :
            currentSlug === "students" ? "My Students" :
            currentSlug === "analytics" ? "Studio Analytics" :
            "Teacher Studio"
          } 
          subtitle={
            currentSlug === "chapters" ? "Chapter and syllabus curriculum" :
            currentSlug === "upload" ? "Drag and drop media files" :
            currentSlug === "quizzes" ? "Ongoing and active tests" :
            currentSlug === "assignments" ? "Classwork and sheets due" :
            currentSlug === "live" ? "Launch video lecture" :
            currentSlug === "voice" ? "Voice narrations panel" :
            currentSlug === "students" ? "Student rosters and streaks" :
            currentSlug === "analytics" ? "Performance curves and logs" :
            "Mathematics · Class 9 & 10"
          } 
          userName="Mr. Arjun Patel" 
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        <main className="flex-1 p-4 md:p-8 space-y-8 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
