"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Play, Zap, Eye, Layers } from "lucide-react";

export default function ShowcaseSection() {
  return (
    <section id="showcase" className="py-28 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-purple/10 text-brand-purple text-xs font-bold uppercase tracking-widest mb-4">
            2D & 3D Education
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            See it. <span className="text-gradient">Understand it.</span> Remember it.
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Our dual-mode learning engine combines rich 2D animations with interactive 3D simulations for maximum retention.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 2D Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative rounded-[2.5rem] overflow-hidden bg-white border border-slate-100 shadow-xl hover:shadow-2xl transition-all duration-500"
          >
            <div className="relative h-72 overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=900"
                alt="2D Learning"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1.5 rounded-full bg-brand-blue text-white text-xs font-bold flex items-center gap-1.5">
                  <Zap className="w-3 h-3" /> 2D Animated
                </span>
              </div>
              <button className="absolute bottom-1/2 right-1/2 translate-x-1/2 translate-y-1/2 w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform">
                <Play className="w-6 h-6 text-brand-blue fill-brand-blue" />
              </button>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-3">2D Story-based Learning</h3>
              <p className="text-slate-500 mb-6">Character-driven animated stories make abstract concepts concrete and memorable for every age group.</p>
              <div className="flex gap-3 flex-wrap">
                {["Chapter-wise", "Interactive", "Voice-over", "Subtitles"].map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-semibold">{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 3D Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative rounded-[2.5rem] overflow-hidden bg-slate-900 border border-slate-800 shadow-xl hover:shadow-2xl transition-all duration-500"
          >
            <div className="relative h-72 overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=900"
                alt="3D Simulation"
                fill
                className="object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1.5 rounded-full bg-brand-purple text-white text-xs font-bold flex items-center gap-1.5">
                  <Layers className="w-3 h-3" /> 3D Simulation
                </span>
              </div>
              <button className="absolute bottom-1/2 right-1/2 translate-x-1/2 translate-y-1/2 w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shadow-2xl hover:scale-110 transition-transform border border-white/30">
                <Eye className="w-6 h-6 text-white" />
              </button>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-white mb-3">3D Interactive Simulations</h3>
              <p className="text-slate-400 mb-6">Rotate, zoom, and interact with 3D models of the solar system, human organs, molecular structures and more.</p>
              <div className="flex gap-3 flex-wrap">
                {["360° View", "Real-time", "Touch enabled", "AR ready"].map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold">{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
