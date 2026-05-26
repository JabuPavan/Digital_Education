"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Play, Pause, SkipForward, SkipBack, 
  MessageSquare, Users, HelpCircle, 
  Settings, Maximize2, Volume2, 
  PenTool, Monitor, List, X,
  ArrowLeft, CheckCircle2, AlertCircle,
  Zap, Brain
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

const timelineConcepts = [
  { time: "02:15", title: "Introduction to Atomic Structure", active: true },
  { time: "05:45", title: "Protons and Neutrons", active: false },
  { time: "10:20", title: "Electron Shells Visual", active: false },
  { time: "15:10", title: "Isotopes Explanation", active: false },
];

const students = [
  { name: "Aryan", status: "online", activity: "high" },
  { name: "Priya", status: "online", activity: "med" },
  { name: "Rahul", status: "away", activity: "low" },
  { name: "Sneha", status: "online", activity: "high" },
];

export default function ClassroomPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState("02:15");
  const [progress, setProgress] = useState(15);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activePanel, setActivePanel] = useState<"notes" | "students" | "quiz" | null>(null);

  // Simulate progress
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setProgress(p => (p < 100 ? p + 0.1 : 0));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans overflow-hidden flex flex-col">
      {/* Smart Board Header */}
      <header className="h-16 border-b border-white/10 bg-slate-900/50 backdrop-blur-xl px-6 flex items-center justify-between relative z-50">
        <div className="flex items-center gap-6">
          <Link href="/teacher" className="p-2 hover:bg-white/10 rounded-xl transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-400" />
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-brand-blue flex items-center justify-center shadow-lg shadow-brand-blue/20">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight">Smart Classroom Mode</h1>
              <p className="text-[10px] text-brand-cyan uppercase font-bold tracking-widest">Chapter 4: Atomic Theory · Grade 9-A</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex -space-x-2 mr-4">
            {students.map((s, i) => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                {s.name[0]}
              </div>
            ))}
            <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-brand-blue flex items-center justify-center text-[10px] font-bold">
              +28
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/10 transition-colors">
            <Monitor className="w-4 h-4" />
            Screen Share
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-brand-blue text-white rounded-xl text-xs font-bold hover:scale-105 transition-transform">
            <Users className="w-4 h-4" />
            Student View
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Immersive Area */}
        <main className="flex-1 relative bg-black flex items-center justify-center overflow-hidden">
          {/* Placeholder for Video/Visuals */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10" />
            <Image 
              src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=2000" 
              alt="Scientific Visualization" 
              fill 
              className="object-cover opacity-60"
            />
          </div>

          {/* Centered Visual Element (Simulating 3D model) */}
          <motion.div 
            animate={{ 
              rotateY: 360,
              y: [0, -20, 0]
            }}
            transition={{ 
              rotateY: { duration: 20, repeat: Infinity, ease: "linear" },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
            className="relative z-20 w-[400px] h-[400px]"
          >
            <div className="absolute inset-0 rounded-full bg-brand-blue/20 blur-[100px] animate-pulse" />
            <div className="w-full h-full border-4 border-dashed border-brand-cyan/30 rounded-full flex items-center justify-center">
               {/* Atomic Structure Placeholder */}
               <div className="w-20 h-20 bg-brand-purple rounded-full shadow-[0_0_50px_rgba(168,85,247,0.5)] flex items-center justify-center">
                  <div className="w-10 h-10 border-2 border-white/20 rounded-full animate-ping" />
               </div>
               <div className="absolute w-4 h-4 bg-brand-cyan rounded-full shadow-[0_0_20px_rgba(6,182,212,0.8)] -top-2" />
               <div className="absolute w-4 h-4 bg-brand-cyan rounded-full shadow-[0_0_20px_rgba(6,182,212,0.8)] -bottom-2" />
            </div>
          </motion.div>

          {/* Floating UI Elements */}
          <AnimatePresence>
            {activePanel === "notes" && (
              <motion.div 
                initial={{ x: 300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 300, opacity: 0 }}
                className="absolute right-8 top-8 bottom-8 w-80 bg-slate-900/80 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 z-40 overflow-hidden flex flex-col"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold flex items-center gap-2">
                    <PenTool className="w-4 h-4 text-brand-cyan" />
                    Teacher Notes
                  </h3>
                  <button onClick={() => setActivePanel(null)}><X className="w-4 h-4 text-slate-400" /></button>
                </div>
                <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar text-sm">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-slate-300">Highlight the difference between protons and neutrons here.</p>
                  </div>
                  <div className="p-4 bg-brand-blue/10 rounded-2xl border border-brand-blue/20">
                    <p className="text-brand-cyan font-bold mb-1">Key Tip:</p>
                    <p className="text-slate-300">Mention that neutrons were discovered later (1932) by Chadwick.</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Teaching Controls HUD */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-4xl px-8 z-50">
            <div className="bg-slate-900/80 backdrop-blur-2xl rounded-3xl border border-white/10 p-4 shadow-2xl">
              {/* Concept Timeline */}
              <div className="mb-4 relative px-4">
                <div className="h-2 bg-white/10 rounded-full w-full overflow-hidden">
                   <motion.div 
                    className="h-full bg-brand-blue"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                   />
                </div>
                {timelineConcepts.map((c, i) => (
                  <div 
                    key={i} 
                    className={cn(
                      "absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-slate-900 shadow-lg cursor-pointer transition-all hover:scale-150",
                      c.active ? "bg-brand-cyan scale-125" : "bg-slate-600"
                    )}
                    style={{ left: `${(i+1)*20}%` }}
                  >
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 border border-white/10 px-2 py-1 rounded text-[8px] font-bold whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                      {c.title}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-white/10 rounded-xl transition-colors"><SkipBack className="w-5 h-5 text-slate-400" /></button>
                    <button 
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-12 h-12 bg-white text-slate-950 rounded-2xl flex items-center justify-center hover:scale-105 transition-transform"
                    >
                      {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
                    </button>
                    <button className="p-2 hover:bg-white/10 rounded-xl transition-colors"><SkipForward className="w-5 h-5 text-slate-400" /></button>
                  </div>
                  
                  <div className="h-8 w-[1px] bg-white/10" />

                  <div className="flex items-center gap-1">
                    <button 
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all",
                        isPlaying ? "bg-red-500/10 text-red-500 border border-red-500/20" : "bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20"
                      )}
                    >
                      <Zap className="w-4 h-4" />
                      {isPlaying ? "Live Teaching" : "Pause & Explain"}
                    </button>
                    <button className="p-2 hover:bg-white/10 rounded-xl transition-colors"><Volume2 className="w-5 h-5 text-slate-400" /></button>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {[
                    { id: "notes" as const, icon: PenTool, label: "Notes" },
                    { id: "quiz" as const, icon: HelpCircle, label: "Quiz" },
                    { id: "students" as const, icon: Users, label: "Students" },
                  ].map(btn => (
                    <button 
                      key={btn.id}
                      onClick={() => setActivePanel(activePanel === btn.id ? null : btn.id)}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border",
                        activePanel === btn.id ? "bg-white text-slate-950 border-white" : "bg-white/5 text-slate-400 border-white/5 hover:bg-white/10"
                      )}
                    >
                      <btn.icon className="w-4 h-4" />
                      {btn.label}
                    </button>
                  ))}
                  <button className="p-2 hover:bg-white/10 rounded-xl transition-colors"><Maximize2 className="w-5 h-5 text-slate-400" /></button>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Sidebar Navigation */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.aside 
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 300, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="bg-slate-900 border-l border-white/10 flex flex-col"
            >
              <div className="p-6 border-b border-white/5">
                <h2 className="font-bold text-sm uppercase tracking-widest text-slate-500 mb-4">Chapter Navigation</h2>
                <div className="space-y-1">
                  {[
                    { title: "The Discovery of Electrons", time: "10:00", active: false },
                    { title: "Thomson's Plum Pudding Model", time: "12:30", active: false },
                    { title: "Rutherford's Gold Foil Exp.", time: "15:00", active: true },
                    { title: "The Modern Atomic Cloud", time: "08:45", active: false },
                  ].map((item, i) => (
                    <button 
                      key={i} 
                      className={cn(
                        "w-full text-left px-4 py-3 rounded-xl text-xs font-medium flex items-center justify-between transition-all group",
                        item.active ? "bg-brand-blue text-white shadow-lg shadow-brand-blue/20" : "text-slate-400 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span className={cn("w-5 h-5 rounded-md flex items-center justify-center font-bold", item.active ? "bg-white/20" : "bg-slate-800")}>
                          {i + 1}
                        </span>
                        {item.title}
                      </span>
                      {item.active && <Play className="w-3 h-3 fill-current" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Student Interactions</h3>
                <div className="space-y-3">
                  {[
                    { user: "Aryan Singh", type: "doubt", text: "Why do electrons not fall into the nucleus?" },
                    { user: "Priya Mehta", type: "answer", text: "Submitted Quiz 1 (Score: 100%)" },
                    { user: "Karan Sharma", type: "signal", text: "Requested 'Explain Again'" },
                  ].map((log, i) => (
                    <div key={i} className="p-3 bg-white/5 rounded-2xl border border-white/5 flex gap-3">
                      <div className={cn(
                        "w-2 h-2 rounded-full mt-1.5 flex-shrink-0",
                        log.type === "doubt" ? "bg-orange-500" : log.type === "answer" ? "bg-green-500" : "bg-brand-cyan"
                      )} />
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-slate-300">{log.user}</p>
                        <p className="text-[10px] text-slate-500 line-clamp-2 mt-0.5">{log.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-slate-950/50">
                 <button className="w-full py-4 bg-brand-cyan text-slate-950 font-black text-xs rounded-2xl uppercase tracking-tighter hover:scale-105 transition-transform flex items-center justify-center gap-2">
                    <Brain className="w-4 h-4" />
                    Launch Interactive Quiz
                 </button>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Sidebar Toggle */}
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="absolute right-0 top-1/2 -translate-y-1/2 w-6 h-20 bg-slate-800 border border-white/10 border-r-0 rounded-l-xl flex items-center justify-center z-50 hover:bg-slate-700 transition-colors"
        >
          <List className="w-4 h-4 text-slate-400 rotate-90" />
        </button>
      </div>
    </div>
  );
}
