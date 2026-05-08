"use client";

import React from "react";
import { motion } from "framer-motion";
import { Play, Sparkles, Globe, Brain } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center justify-center">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10">
        <div className="absolute top-[10%] left-[5%] w-72 h-72 bg-brand-blue/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[10%] right-[5%] w-96 h-96 bg-brand-purple/20 rounded-full blur-[150px] animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Sparkles className="w-4 h-4 text-brand-blue" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-600">
              The Future of Education
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
            Transforming <br />
            <span className="text-gradient">Traditional Learning</span> <br />
            into Visual Magic.
          </h1>

          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-xl">
            Replace static PDFs and boring notes with immersive 2D/3D visual learning. 
            Designed for the next generation of students and modern schools.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="/login">
              <button className="px-8 py-4 rounded-2xl bg-brand-blue text-white font-bold text-lg shadow-xl shadow-brand-blue/30 hover:scale-105 transition-transform flex items-center gap-3">
                Explore Visual Lessons
                <Play className="w-5 h-5 fill-current" />
              </button>
            </Link>
            <Link href="/login">
              <button className="px-8 py-4 rounded-2xl glass font-bold text-lg hover:bg-white transition-all flex items-center gap-3 border border-slate-200">
                For Schools
                <Globe className="w-5 h-5 text-brand-blue" />
              </button>
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-8 grayscale opacity-50">
            <div className="flex flex-col">
              <span className="text-2xl font-bold">500+</span>
              <span className="text-xs uppercase tracking-tighter">Schools</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold">1M+</span>
              <span className="text-xs uppercase tracking-tighter">Students</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold">10k+</span>
              <span className="text-xs uppercase tracking-tighter">Lessons</span>
            </div>
          </div>
        </motion.div>

        {/* Hero Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[3rem] overflow-hidden glass p-4 shadow-2xl border-white/50">
            <div className="aspect-[4/3] rounded-[2.5rem] overflow-hidden bg-slate-900 relative group">
              <img 
                src="https://images.unsplash.com/photo-1620712943543-bcc4628c7215?auto=format&fit=crop&q=80&w=1000" 
                alt="Visual Learning" 
                className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="glass p-6 rounded-2xl border-white/20">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full bg-brand-cyan flex items-center justify-center">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Interactive Biology</h4>
                      <p className="text-xs text-slate-300">Human Circulatory System 3D</p>
                    </div>
                  </div>
                  <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-brand-cyan" 
                      initial={{ width: "0%" }}
                      animate={{ width: "75%" }}
                      transition={{ duration: 2, delay: 1 }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating elements */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 glass p-6 rounded-3xl shadow-xl z-20 border-white/30"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Streak</p>
                <p className="text-sm font-bold text-slate-900">12 Days</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 -left-6 glass p-6 rounded-3xl shadow-xl z-20 border-white/30"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center text-white">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Live</p>
                <p className="text-sm font-bold text-slate-900">1.2k Students</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
