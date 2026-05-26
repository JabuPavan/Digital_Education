"use client";

import React from "react";
import { motion } from "framer-motion";
import { Play, Sparkles, Globe } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen pt-24 md:pt-32 pb-12 md:pb-20 overflow-hidden flex items-center justify-center">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-48 md:w-72 h-48 md:h-72 bg-brand-blue/20 rounded-full blur-[80px] md:blur-[120px]" />
        <div className="absolute bottom-[10%] right-[5%] w-64 md:w-96 h-64 md:h-96 bg-brand-purple/20 rounded-full blur-[100px] md:blur-[150px]" />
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

        {/* Hero Visual - Premium & Cleaned */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative px-4 sm:px-0"
        >
          {/* Main Visual Container */}
          <div className="relative z-10 rounded-[2.5rem] md:rounded-[4rem] overflow-hidden bg-slate-900 p-2 md:p-3 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border border-slate-200/10 group">
            <div className="aspect-[4/3] rounded-[2rem] md:rounded-[3.5rem] overflow-hidden relative">
              <Image 
                src="/hero_classroom_professional.png" 
                alt="Professional Digital Classroom" 
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover opacity-95"
                priority
              />
              {/* Subtle Elegant Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent" />
            </div>
          </div>

          {/* Decorative Ring */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-brand-blue/5 rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
