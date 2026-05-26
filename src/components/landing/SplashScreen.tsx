"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Only show once per session to avoid annoying users
    const hasSeenSplash = sessionStorage.getItem("hasSeenSplash");
    if (hasSeenSplash) {
      setIsVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setIsVisible(false);
      sessionStorage.setItem("hasSeenSplash", "true");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
        >
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 10, opacity: 10, y: 0 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="relative w-40 h-40 md:w-56 md:h-56 z-10"
          >
            <Image
              src="/DE_Logo.png"
              alt="DE Logo"
              fill
              sizes="(max-width: 768px) 160px, 224px"
              className="object-contain filter drop-shadow-xl"
              priority
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-8 text-center z-10"
          >
            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 mb-3">
              Digital <span className="text-brand-blue">Education</span>
            </h1>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-px bg-slate-200" />
              <p className="text-slate-500 font-bold tracking-[0.25em] uppercase text-[10px] md:text-xs">
                Empowering Minds
              </p>
              <div className="w-12 h-px bg-slate-200" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="absolute bottom-16 w-48 h-1 bg-slate-100 rounded-full overflow-hidden z-10"
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ delay: 0.8, duration: 1.5, ease: "easeInOut", repeat: Infinity }}
              className="w-full h-full bg-brand-blue rounded-full"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
