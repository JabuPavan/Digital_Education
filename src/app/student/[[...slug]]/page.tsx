"use client";
import React, { useState, use } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { motion } from "framer-motion";
import {
  LayoutDashboard, BookOpen, Trophy, Play,
  BarChart3, HelpCircle, CheckCircle, ArrowRight,
  Award
} from "lucide-react";

const navItems = [
  { label: "My Learning", href: "/student", icon: LayoutDashboard },
  { label: "Subjects", href: "/student/subjects", icon: BookOpen },
  { label: "Achievements", href: "/student/achievements", icon: Trophy },
  { label: "Quizzes", href: "/student/quizzes", icon: HelpCircle },
  { label: "Progress", href: "/student/progress", icon: BarChart3 },
];

const subjects = [
  { name: "Mathematics", icon: "📐", completion: 72, nextLesson: "Chapter 3: Quadratic Equations", color: "from-blue-500 to-cyan-400", totalLessons: 24, completedLessons: 17, grade: "A" },
  { name: "Science", icon: "🔬", completion: 55, nextLesson: "Chapter 2: Cell Division 3D", color: "from-green-500 to-emerald-400", totalLessons: 30, completedLessons: 16, grade: "B+" },
  { name: "English", icon: "📖", completion: 88, nextLesson: "Chapter 5: Creative Writing", color: "from-purple-500 to-pink-400", totalLessons: 18, completedLessons: 16, grade: "A+" },
  { name: "Social Studies", icon: "🌍", completion: 40, nextLesson: "Chapter 2: Ancient Civilizations", color: "from-orange-500 to-amber-400", totalLessons: 20, completedLessons: 8, grade: "B" },
  { name: "Computer Science", icon: "💻", completion: 95, nextLesson: "Chapter 8: Algorithms", color: "from-indigo-500 to-blue-400", totalLessons: 22, completedLessons: 21, grade: "A+" },
];

const continueItems = [
  { title: "Linear Equations – Motion Visual", subject: "Math", type: "2D", progress: 65, duration: "12 min" },
  { title: "Human Circulatory System 3D", subject: "Science", type: "3D", progress: 30, duration: "18 min" },
  { title: "World War II Interactive Timeline", subject: "History", type: "3D", progress: 80, duration: "8 min" },
];

const studentQuizzes = [
  { title: "Quadratic Equations Diagnostic", subject: "Math", questions: 15, duration: "20 mins", status: "Active", xp: "150 XP" },
  { title: "Cell Division & Mitosis 3D Quiz", subject: "Science", questions: 10, duration: "15 mins", status: "Active", xp: "100 XP" },
  { title: "English Tenses Mastery", subject: "English", questions: 20, duration: "25 mins", status: "Completed", xp: "180 XP", score: "90%" },
  { title: "Greek Civilizations Quiz", subject: "Social Studies", questions: 12, duration: "15 mins", status: "Upcoming", xp: "120 XP" },
];

const achievementsList = [
  { title: "Math Master", desc: "Complete 5 chapters of Mathematics with over 80% score.", icon: "🥇", unlocked: true, date: "2026-05-10" },
  { title: "Science Explorer", desc: "Interact with 10 different 3D science simulations.", icon: "🔬", unlocked: true, date: "2026-05-18" },
  { title: "Book Worm", desc: "Read 15 creative stories in the English visual lab.", icon: "📖", unlocked: true, date: "2026-05-20" },
  { title: "Streak Legend", desc: "Maintain a study streak of 14 days consecutively.", icon: "🔥", unlocked: true, date: "2026-05-25" },
  { title: "Quiz Champion", desc: "Ace 5 quizzes in a row with a score above 90%.", icon: "⚡", unlocked: false, progress: 80 },
  { title: "Top Scorer", desc: "Achieve the highest score in a class-wide dynamic test.", icon: "🌟", unlocked: false, progress: 50 },
];

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export default function StudentPage({ params }: PageProps) {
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
              <h2 className="text-2xl font-black tracking-tight text-slate-900">My Subjects</h2>
              <p className="text-sm text-slate-500">Track syllabus completion, grades, and upcoming digital visual lessons.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjects.map((s) => (
                <div key={s.name} className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm hover:shadow-lg transition-all group">
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-3xl shadow-md group-hover:scale-105 transition-transform`}>
                      {s.icon}
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-black text-slate-900">{s.grade}</span>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Current Grade</p>
                    </div>
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2">{s.name}</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs text-slate-500 mb-1.5 font-medium">
                        <span>Syllabus Completion</span>
                        <span>{s.completion}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full bg-gradient-to-r ${s.color}`} style={{ width: `${s.completion}%` }} />
                      </div>
                    </div>
                    <div className="pt-2 border-t border-slate-50 flex items-center justify-between text-xs text-slate-400 font-medium">
                      <span>Lessons: {s.completedLessons}/{s.totalLessons}</span>
                      <span className="text-brand-purple font-semibold hover:underline cursor-pointer flex items-center gap-1">
                        Resume <Play className="w-3 h-3 fill-current" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case "achievements":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black tracking-tight text-slate-900">Achievements & Badges</h2>
                <p className="text-sm text-slate-500">Collect XP points, unlock educational badges, and climb the scholar ranks.</p>
              </div>
              <div className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 text-white font-bold shadow-lg shadow-yellow-500/10">
                <Award className="w-5 h-5 animate-pulse" />
                <span>Level 8 Scholar</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievementsList.map((a) => (
                <div key={a.title} className={`bg-white rounded-3xl border p-6 relative overflow-hidden shadow-sm hover:shadow-md transition-all ${a.unlocked ? "border-slate-100" : "border-slate-200/60 opacity-80"}`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm ${a.unlocked ? "bg-slate-900 text-white" : "bg-slate-100 grayscale"}`}>
                      {a.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">{a.title}</h3>
                      {a.unlocked ? (
                        <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded">Unlocked</span>
                      ) : (
                        <span className="text-[10px] bg-slate-100 text-slate-500 font-bold px-2 py-0.5 rounded">Locked</span>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mb-6 leading-relaxed font-medium">{a.desc}</p>
                  
                  {a.unlocked ? (
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                      Unlocked on {a.date}
                    </div>
                  ) : (
                    <div>
                      <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">
                        <span>Progress</span>
                        <span>{a.progress}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-purple rounded-full" style={{ width: `${a.progress}%` }} />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        );

      case "quizzes":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">Interactive Quizzes</h2>
              <p className="text-sm text-slate-500">Test your learning, earn extra XP, and evaluate your understanding of chapters.</p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50 text-[10px] uppercase font-bold text-slate-400 tracking-widest border-b border-slate-100">
                      <th className="px-6 py-4">Quiz details</th>
                      <th className="px-6 py-4">Duration & Qs</th>
                      <th className="px-6 py-4">XP Reward</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {studentQuizzes.map((q, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/30 transition-colors">
                        <td className="px-6 py-5">
                          <p className="font-bold text-slate-900 text-sm">{q.title}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{q.subject}</p>
                        </td>
                        <td className="px-6 py-5">
                          <p className="text-xs font-semibold text-slate-600">{q.questions} Questions</p>
                          <p className="text-[10px] text-slate-400 font-medium">{q.duration}</p>
                        </td>
                        <td className="px-6 py-5">
                          <span className="text-xs font-bold text-brand-purple">{q.xp}</span>
                        </td>
                        <td className="px-6 py-5">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            q.status === "Active" ? "bg-green-100 text-green-700" :
                            q.status === "Completed" ? "bg-blue-100 text-blue-700" :
                            "bg-yellow-100 text-yellow-700"
                          }`}>
                            {q.status}
                          </span>
                        </td>
                        <td className="px-6 py-5">
                          {q.status === "Active" ? (
                            <button className="px-4 py-2 rounded-xl bg-brand-blue text-white font-bold text-xs hover:bg-brand-blue/90 active:scale-95 transition-all shadow-sm">
                              Start Quiz
                            </button>
                          ) : q.status === "Completed" ? (
                            <div className="flex items-center gap-1">
                              <span className="text-xs font-bold text-slate-700">Score: {q.score}</span>
                            </div>
                          ) : (
                            <span className="text-xs font-medium text-slate-400">Locked</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        );

      case "progress":
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">Academic Progress</h2>
              <p className="text-sm text-slate-500">Analyze your learning patterns, weekly study hours, and performance insights.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2">Overall Lesson Score</p>
                  <p className="text-4xl font-black text-slate-950">84.5%</p>
                </div>
                <div className="mt-8 relative h-16 bg-slate-50 rounded-2xl flex items-center justify-between px-4 border border-slate-100">
                  <span className="text-xs font-bold text-slate-700">Rank in Class</span>
                  <span className="text-xs font-black text-brand-purple">#4 of 42 Students</span>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2">Monthly Study Time</p>
                  <p className="text-4xl font-black text-slate-950">32.4 hrs</p>
                </div>
                <div className="mt-8 relative h-16 bg-slate-50 rounded-2xl flex items-center justify-between px-4 border border-slate-100">
                  <span className="text-xs font-bold text-slate-700">Weekly Target</span>
                  <span className="text-xs font-black text-green-600">120% Completed</span>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2">Concept Videos Viewed</p>
                  <p className="text-4xl font-black text-slate-950">54 Videos</p>
                </div>
                <div className="mt-8 relative h-16 bg-slate-50 rounded-2xl flex items-center justify-between px-4 border border-slate-100">
                  <span className="text-xs font-bold text-slate-700">Interactive 3D Views</span>
                  <span className="text-xs font-black text-brand-cyan">18 Simulations</span>
                </div>
              </div>
            </div>

            {/* Visual Study Hours Chart */}
            <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Study Activity</h3>
                  <p className="text-xs text-slate-400">Weekly visual learning hours</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-blue" />
                  <span className="text-xs font-bold text-slate-500">Hours Studied</span>
                </div>
              </div>
              <div className="h-64 flex items-end gap-3 md:gap-6 px-4">
                {[1.5, 3.2, 4.8, 2.0, 5.5, 3.8, 4.0].map((hours, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div className="text-xs font-bold text-slate-700">{hours}h</div>
                    <div 
                      className="w-full bg-gradient-to-t from-brand-blue/30 to-brand-blue rounded-t-lg transition-all" 
                      style={{ height: `${(hours / 6) * 160}px` }} 
                    />
                    <div className="text-[10px] font-bold text-slate-400 uppercase">
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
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
            {/* XP & Streak Banner */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan rounded-2xl p-6 text-white flex flex-col sm:flex-row gap-6 items-center justify-between shadow-md">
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
                  <div key={item.title} className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer shadow-sm">
                    <div className="h-32 bg-gradient-to-br from-slate-800 to-slate-900 relative flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 text-white fill-white" />
                      </div>
                      <span className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-white/10 text-white text-[10px] font-bold border border-white/20">{item.type}</span>
                      <span className="absolute bottom-3 left-3 text-white/60 text-[10px]">{item.duration} remaining</span>
                    </div>
                    <div className="p-4">
                      <p className="font-semibold text-slate-900 text-sm mb-1 leading-snug truncate">{item.title}</p>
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
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-slate-900 text-lg">My Subjects</h2>
                <span className="text-brand-blue text-xs font-bold hover:underline cursor-pointer flex items-center gap-1" onClick={() => window.location.href = "/student/subjects"}>
                  View All <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {subjects.slice(0, 3).map(s => (
                  <div key={s.name} className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-lg transition-shadow cursor-pointer group shadow-sm">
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
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-bold text-slate-900">Recent Achievements</h2>
                <span className="text-brand-purple text-xs font-bold hover:underline cursor-pointer flex items-center gap-1" onClick={() => window.location.href = "/student/achievements"}>
                  Show Achievements <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="flex gap-3 md:gap-4 flex-wrap">
                {["🥇 Math Master", "🔬 Science Explorer", "📖 Book Worm", "🔥 Streak Legend"].map(badge => (
                  <div key={badge} className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-full bg-gradient-to-r from-slate-900 to-slate-700 text-white text-[10px] md:text-sm font-semibold shadow-md">
                    <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-brand-cyan" />
                    {badge}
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
        title="DE Student" 
        subtitle="Visual Learning Hub" 
        navItems={navItems} 
        accentColor="from-brand-purple to-pink-500" 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <DashboardHeader 
          title={
            currentSlug === "subjects" ? "My Subjects" :
            currentSlug === "achievements" ? "Achievements" :
            currentSlug === "quizzes" ? "Quizzes & Tests" :
            currentSlug === "progress" ? "Progress & Stats" :
            "My Learning"
          } 
          subtitle={
            currentSlug === "subjects" ? "Detailed syllabus overview" :
            currentSlug === "achievements" ? "Your visual badge cabinet" :
            currentSlug === "quizzes" ? "Ongoing and dynamic tests" :
            currentSlug === "progress" ? "Weekly study analytics" :
            "Welcome back, Aryan! 🔥 14-day streak"
          } 
          userName="Aryan Singh" 
          userAvatar="https://i.pravatar.cc/80?img=11" 
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        <main className="flex-1 p-4 md:p-8 space-y-8 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
