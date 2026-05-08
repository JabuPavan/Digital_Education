"use client";
import { motion } from "framer-motion";
import { Upload, Video, Mic, BookOpen, HelpCircle, Users, BarChart2, Calendar } from "lucide-react";

const studioFeatures = [
  { icon: Upload, label: "Upload 2D Videos" },
  { icon: Video, label: "3D Content Upload" },
  { icon: Mic, label: "Voice-over Lessons" },
  { icon: BookOpen, label: "Chapter Manager" },
  { icon: HelpCircle, label: "Quiz Builder" },
  { icon: Users, label: "Live Classes" },
  { icon: BarChart2, label: "Student Analytics" },
  { icon: Calendar, label: "Assignment Scheduler" },
];

export default function TeacherStudioPreview() {
  return (
    <section id="teacher-studio" className="py-28 bg-slate-950 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.15),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(139,92,246,0.15),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-cyan/20 text-brand-cyan text-xs font-bold uppercase tracking-widest mb-6">Teacher Studio</span>
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
              Your creative <br /><span className="text-brand-cyan">teaching space.</span>
            </h2>
            <p className="text-slate-400 text-lg mb-10">
              A YouTube Studio meets Notion experience designed exclusively for teachers. Create, manage, and deliver world-class visual lessons with zero technical skills.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {studioFeatures.map((feature, i) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <feature.icon className="w-4 h-4 text-brand-cyan" />
                  <span className="text-sm text-slate-300 font-medium">{feature.label}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="mt-10 px-8 py-4 rounded-2xl bg-brand-cyan text-slate-900 font-bold text-lg hover:bg-white transition-colors shadow-xl shadow-brand-cyan/20"
            >
              Explore Teacher Studio
            </motion.button>
          </motion.div>

          {/* Studio mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-slate-900 rounded-3xl border border-slate-700/50 overflow-hidden shadow-2xl">
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-700/50">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-3 text-slate-500 text-xs font-mono">ED Teacher Studio</span>
              </div>
              <div className="flex">
                {/* Sidebar */}
                <div className="w-16 bg-slate-800 border-r border-slate-700/50 p-3 space-y-4">
                  {[Video, Upload, HelpCircle, BarChart2, Calendar].map((Icon, i) => (
                    <div key={i} className={`w-10 h-10 rounded-xl flex items-center justify-center ${i === 0 ? "bg-brand-cyan/20 text-brand-cyan" : "text-slate-500 hover:text-white"}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  ))}
                </div>
                {/* Content area */}
                <div className="flex-1 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white font-bold text-sm">Chapter 3 – Cell Division</span>
                    <span className="px-2 py-1 rounded-lg bg-green-500/20 text-green-400 text-xs font-bold">Published</span>
                  </div>
                  <div className="space-y-2">
                    {["Intro to Mitosis (2D Anim.)", "Cell Structure 3D Model", "Quiz: Phases", "Assignment"].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700/30">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs ${["bg-brand-blue", "bg-brand-purple", "bg-orange-500", "bg-green-500"][i]}`}>
                          {i + 1}
                        </div>
                        <span className="text-slate-300 text-xs">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-3 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20">
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                      <span>Chapter completion</span>
                      <span className="text-brand-cyan font-bold">78%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-cyan w-[78%] rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
