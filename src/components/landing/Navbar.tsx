"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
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
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        isScrolled ? "py-2" : "py-6"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between relative">
        {/* Large Logo - Breaking out of the container */}
        <Link href="/" className="flex-shrink-0 -ml-4">
          <img 
            src="/DE_Logo.png" 
            alt="DE Logo" 
            className={cn(
              "transition-all duration-500 object-contain drop-shadow-xl",
              isScrolled ? "w-24 h-24" : "w-32 h-32 md:w-48 md:h-48"
            )} 
          />
        </Link>

        {/* Minimal Desktop Nav Container */}
        <div className={cn(
          "hidden md:flex items-center gap-8 px-8 py-3 rounded-full transition-all duration-300 border border-white/20",
          isScrolled ? "glass shadow-lg" : "bg-white/10 backdrop-blur-md"
        )}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-bold text-slate-700 hover:text-brand-blue transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="w-px h-4 bg-slate-300 mx-2" />
          <Link
            href="/login"
            className="text-sm font-bold text-slate-900 hover:text-brand-blue transition-colors"
          >
            Login
          </Link>
          <Link
            href="/login"
            className="text-sm font-semibold px-6 py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-all flex items-center gap-2 group shadow-lg"
          >
            Get Started
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-3 rounded-2xl bg-white shadow-lg text-slate-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-6 right-6 glass p-6 rounded-3xl md:hidden flex flex-col gap-4 shadow-2xl"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-slate-600 px-4 py-2 hover:bg-slate-50 rounded-xl"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/login"
              className="mt-2 w-full text-center font-bold px-6 py-4 rounded-2xl border border-slate-200 text-slate-900"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Login
            </Link>
            <Link
              href="/login"
              className="w-full text-center font-semibold px-6 py-4 rounded-2xl bg-brand-blue text-white shadow-lg shadow-brand-blue/30"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get Started
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
