"use client";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-28 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[3.5rem] overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-16 md:p-24 text-center"
        >
          {/* Background orbs */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl -translate-y-1/2" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-purple/20 rounded-full blur-3xl translate-y-1/2" />

          <div className="relative z-10">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-block mb-6"
            >
              <Sparkles className="w-12 h-12 text-brand-cyan mx-auto" />
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Ready to Transform <br />
              <span className="text-brand-cyan">Your School?</span>
            </h2>
            <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto">
              Join 500+ schools already delivering world-class visual education. 
              Get onboarded in under 24 hours — no technical expertise required.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/super-admin"
                  className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-brand-cyan text-slate-900 font-bold text-lg shadow-2xl shadow-brand-cyan/30 hover:bg-white transition-colors"
                >
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="#pricing"
                  className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-white/10 border border-white/20 text-white font-bold text-lg hover:bg-white/20 transition-colors backdrop-blur-sm"
                >
                  View Pricing
                </Link>
              </motion.div>
            </div>

            <p className="text-slate-500 text-sm mt-8">No credit card required · 30-day free trial · Cancel anytime</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
