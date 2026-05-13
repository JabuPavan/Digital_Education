"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { School, UserCheck, BarChart3, Shield, Clock, LineChart, Trophy, Bell } from "lucide-react";

const schoolBenefits = [
  { icon: School, title: "Multi-Class Management", desc: "Organize students, teachers, subjects, and timetables from one clean dashboard." },
  { icon: UserCheck, title: "Teacher Empowerment", desc: "Give teachers a pro-grade studio to create, upload, and manage visual lessons." },
  { icon: BarChart3, title: "Performance Insights", desc: "Real-time analytics on class-wide performance, attendance, and subject completion." },
  { icon: Shield, title: "Secure & Compliant", desc: "Role-based access control ensures every user sees only what they should." },
];

const parentBenefits = [
  { icon: Clock, title: "Watch Time Tracking", desc: "Know exactly how long and when your child is studying each subject." },
  { icon: LineChart, title: "Learning Analytics", desc: "Monthly progress reports with weak topic identification and improvement tips." },
  { icon: Trophy, title: "Achievement Alerts", desc: "Get notified every time your child earns a badge, completes a streak, or aces a quiz." },
  { icon: Bell, title: "Homework Notifications", desc: "Never miss an assignment with smart deadline reminders and completion status." },
];

function BenefitCard({ icon: Icon, title, desc, accent }: { icon: React.ElementType; title: string; desc: string; accent: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex items-start gap-4 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 group"
    >
      <div className={`w-12 h-12 rounded-xl ${accent} flex items-center justify-center text-white flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <h4 className="font-bold text-slate-900 mb-1">{title}</h4>
        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}

export default function BenefitsSection() {
  return (
    <section id="schools" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 space-y-28">
        {/* School Benefits */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-bold uppercase tracking-widest mb-4">For Schools</span>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              The Complete <span className="text-brand-blue">School Operating System</span>
            </h2>
            <p className="text-slate-500 mb-8 text-lg">Everything a modern school needs — from student enrollment to lesson delivery — in one premium platform.</p>
            <div className="space-y-2">
              {schoolBenefits.map(b => <BenefitCard key={b.title} {...b} accent="bg-brand-blue" />)}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100 aspect-[4/3] group"
          >
            <Image
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=900"
              alt="School Dashboard"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/20 to-transparent" />
          </motion.div>
        </div>

        {/* Parent Benefits */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100 order-last lg:order-first aspect-[4/3] group"
          >
            <Image
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=900"
              alt="Parent Dashboard"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/20 to-transparent" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-purple/10 text-brand-purple text-xs font-bold uppercase tracking-widest mb-4">For Parents</span>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Stay Connected to Your Child&apos;s <span className="text-brand-purple">Growth</span>
            </h2>
            <p className="text-slate-500 mb-8 text-lg">Real-time visibility into your child&apos;s learning journey — without the stress of chasing teachers.</p>
            <div className="space-y-2">
              {parentBenefits.map(b => <BenefitCard key={b.title} {...b} accent="bg-brand-purple" />)}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
