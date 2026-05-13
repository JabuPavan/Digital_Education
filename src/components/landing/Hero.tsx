"use client";

import React from "react";
import { motion } from "framer-motion";
import { Play, Sparkles, Globe, Brain } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen pt-24 md:pt-32 pb-12 md:pb-20 overflow-hidden flex items-center justify-center">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-48 md:w-72 h-48 md:h-72 bg-brand-blue/20 rounded-full blur-[80px] md:blur-[120px] animate-pulse" />
        <div className="absolute bottom-[10%] right-[5%] w-64 md:w-96 h-64 md:h-96 bg-brand-purple/20 rounded-full blur-[100px] md:blur-[150px] animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left z-10"
        >
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 backdrop-blur-xl border border-brand-blue/20 mb-6 md:mb-8 shadow-premium relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/10 to-brand-purple/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Sparkles className="w-4 h-4 text-brand-blue animate-spin-slow" />
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-slate-800 relative z-10">
              The Future of Education
            </span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold leading-[0.95] mb-6 tracking-tighter">
            Digital Visual <br className="hidden sm:block" />
            <span className="text-gradient">Intelligence</span> <br className="hidden sm:block" />
            Empowering Schools.
          </h1>

          <p className="text-base md:text-lg lg:text-xl text-slate-600 mb-8 md:mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
            Stop replacing teachers. Start empowering them. DE transforms traditional classrooms into immersive, digital-first learning hubs.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Link href="/login" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-5 rounded-2xl bg-brand-blue text-white font-bold text-lg shadow-2xl shadow-brand-blue/30 hover:scale-105 transition-all flex items-center justify-center gap-3 active:scale-95 group">
                Enter Smart Classroom
                <Play className="w-5 h-5 fill-current group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href="/login" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-5 rounded-2xl bg-white border border-slate-200 font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-3 active:scale-95 shadow-sm">
                Institution Access
                <Globe className="w-5 h-5 text-brand-blue" />
              </button>
            </Link>
          </div>

          <div className="mt-10 md:mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-8 opacity-60">
             <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tighter">92%</span>
                <span className="text-[10px] uppercase font-bold text-slate-400">Retention Rate</span>
             </div>
             <div className="w-px h-10 bg-slate-200" />
             <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tighter">2,400+</span>
                <span className="text-[10px] uppercase font-bold text-slate-400">Concept Videos</span>
             </div>
          </div>
        </motion.div>

        {/* Hero Visual - REVAMPED */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative px-4 sm:px-0"
        >
          {/* Main Visual Container */}
          <div className="relative z-10 rounded-[2.5rem] md:rounded-[4rem] overflow-hidden bg-slate-900 p-2 md:p-3 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-white/10 group">
            <div className="aspect-[4/3] rounded-[2rem] md:rounded-[3.5rem] overflow-hidden relative">
              <Image 
                src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=1200" 
                alt="The Future of Education" 
                fill
                className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-1000"
                priority
              />
              {/* Animated Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />
              
              {/* Bottom HUD */}
              <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10">
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="bg-black/40 backdrop-blur-2xl p-5 md:p-8 rounded-3xl border border-white/20 shadow-2xl"
                >
                  <div className="flex items-center justify-between mb-4 md:mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-brand-cyan/20 flex items-center justify-center border border-brand-cyan/30">
                        <Brain className="w-6 h-6 md:w-8 md:h-8 text-brand-cyan" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-base md:text-xl tracking-tight">Interactive Smart Board</h4>
                        <p className="text-[10px] md:text-xs text-slate-400 font-bold uppercase tracking-widest">Active Lesson: Molecular Physics</p>
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                       <span className="text-[10px] font-bold text-white uppercase">Live Mode</span>
                    </div>
                  </div>
                  
                  {/* Mock Progress with Markers */}
                  <div className="relative">
                    <div className="w-full h-1.5 md:h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-gradient-to-r from-brand-blue to-brand-cyan" 
                        initial={{ width: "0%" }}
                        animate={{ width: "65%" }}
                        transition={{ duration: 3, delay: 1.5, ease: "easeOut" }}
                      />
                    </div>
                    {[20, 45, 80].map(p => (
                      <div key={p} className="absolute top-1/2 -translate-y-1/2 w-2 h-2 md:w-3 md:h-3 rounded-full bg-white border-2 border-brand-blue shadow-[0_0_10px_rgba(255,255,255,0.8)]" style={{ left: `${p}%` }} />
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Floating UI Elements - More Sophisticated */}
          <motion.div 
            animate={{ y: [0, -20, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-4 md:-top-12 md:-right-12 bg-white/90 backdrop-blur-xl p-5 md:p-7 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl z-20 border border-brand-blue/10 scale-90 md:scale-100"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-brand-blue flex items-center justify-center text-white shadow-lg shadow-brand-blue/20">
                <Sparkles className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-black text-slate-400 tracking-tighter">AI Insight</p>
                <p className="text-sm md:text-base font-bold text-slate-900 leading-none">Concept Clear!</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 20, 0], rotate: [0, -2, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 -left-4 md:-bottom-10 md:-left-10 bg-slate-900/90 backdrop-blur-xl p-5 md:p-7 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl z-20 border border-white/10 scale-90 md:scale-100 text-white"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-brand-purple flex items-center justify-center shadow-lg shadow-brand-purple/20">
                <Globe className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-black text-slate-400 tracking-tighter">Global Impact</p>
                <p className="text-sm md:text-base font-bold leading-none">500+ Schools</p>
              </div>
            </div>
          </motion.div>

          {/* Decorative Ring */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-brand-blue/5 rounded-full -z-10 animate-spin-slow" />
        </motion.div>
      </div>
    </section>
  );
}
