"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Why DE?", href: "#features" },
  { name: "Visual Learning", href: "#visual" },
  { name: "Schools", href: "#schools" },
  { name: "Pricing", href: "#pricing" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 md:px-6 py-4 md:py-6"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between relative">
        {/* Large Logo - Breaking out of the container for a premium feel */}
        <Link href="/" className="flex-shrink-0 -ml-2 md:-ml-4 group relative z-50">
          <div className={cn(
            "relative transition-all duration-700 ease-out",
            isScrolled 
              ? "w-28 h-28 md:w-40 md:h-40 -mt-2 md:-mt-4" 
              : "w-32 h-32 md:w-56 md:h-56"
          )}>
            <Image 
              src="/DE_Logo.png" 
              alt="DE Logo" 
              fill
              className={cn(
                "object-contain transition-all duration-500 group-hover:scale-105",
                isScrolled ? "drop-shadow-2xl brightness-110" : "drop-shadow-xl"
              )}
              priority
              sizes="(max-width: 768px) 150px, 300px"
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className={cn(
          "hidden md:flex items-center gap-8 px-8 py-3 rounded-full transition-all duration-500 border border-white/20 shadow-glass",
          isScrolled ? "bg-white/80 backdrop-blur-xl" : "bg-white/10 backdrop-blur-md"
        )}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-bold text-slate-700 hover:text-brand-blue transition-all relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-blue transition-all group-hover:w-full" />
            </Link>
          ))}
          <div className="w-px h-4 bg-slate-300/50 mx-2" />
          <Link
            href="/login"
            className="text-sm font-semibold px-6 py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-all flex items-center gap-2 group shadow-lg hover:shadow-slate-900/20 active:scale-95"
          >
            Get Started
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Mobile Toggle & Action */}
        <div className="flex items-center gap-3 md:hidden">
          <Link href="/login" className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold shadow-lg">
            Join
          </Link>
          <button
            className="p-2.5 rounded-xl bg-white/90 backdrop-blur-md shadow-lg text-slate-600 hover:text-brand-blue transition-colors border border-slate-100"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="absolute top-24 left-4 right-4 glass p-6 rounded-[2rem] md:hidden flex flex-col gap-6 shadow-2xl border border-white/40 z-50"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-lg font-bold text-slate-800 px-4 py-3 hover:bg-brand-blue/5 rounded-xl transition-colors flex items-center justify-between group"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                    <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-brand-blue" />
                  </Link>
                ))}
              </div>
              <div className="h-px bg-slate-100/50" />
              <Link
                href="/login"
                className="w-full text-center font-bold px-6 py-4 rounded-2xl bg-brand-blue text-white shadow-xl shadow-brand-blue/30 active:scale-95 transition-transform flex items-center justify-center gap-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
