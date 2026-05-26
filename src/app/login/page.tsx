"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Mail, Lock, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

const roles = [
  { id: "super-admin", label: "Super Admin", email: "superadmin@ed.com", pass: "admin123", color: "bg-brand-blue" },
  { id: "principal", label: "Principal", email: "vikram@dps.edu", pass: "principal123", color: "bg-brand-blue" },
  { id: "school-admin", label: "School Admin", email: "admin@dps.edu", pass: "school123", color: "bg-indigo-600" },
  { id: "teacher", label: "Teacher", email: "arjun@dps.edu", pass: "teacher123", color: "bg-brand-cyan" },
  { id: "creator", label: "Content Creator", email: "creator@ed.com", pass: "creator123", color: "bg-brand-purple" },
  { id: "student", label: "Student", email: "aryan@dps.edu", pass: "student123", color: "bg-brand-purple" },
  { id: "parent", label: "Parent", email: "rahul@gmail.com", pass: "parent123", color: "bg-orange-500" },
];

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState(roles[3]); // Default to Student
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      router.push(`/${selectedRole.id}`);
    }, 1500);
  };

  const fillDemo = (role: typeof roles[0]) => {
    setSelectedRole(role);
    setEmail(role.email);
    setPassword(role.pass);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-purple/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Branding/Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden lg:block"
        >
          <Link href="/" className="flex items-center gap-4 mb-12 group">
            <div className="relative w-24 h-24 transition-transform duration-500 group-hover:scale-110">
              <Image src="/DE_Logo.png" alt="DE Logo" fill sizes="(max-width: 768px) 160px, 192px" className="object-contain filter drop-shadow-md" priority />
            </div>
            <span className="font-bold text-3xl tracking-tight">
              Digital <span className="text-brand-blue">Education</span>
            </span>
          </Link>

          <h2 className="text-4xl font-bold leading-tight mb-6">
            Enter the future of <br />
            <span className="text-gradient">Visual Education.</span>
          </h2>
          
          <div className="space-y-6">
            {[
              "Experience 2D & 3D Interactive Lessons",
              "Track Real-time Academic Growth",
              "AI-Powered Personalized Learning",
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-3 text-slate-600">
                <div className="w-6 h-6 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="font-medium">{text}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 rounded-3xl bg-slate-50 border border-slate-100 max-w-sm shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-5 h-5 text-yellow-500" />
              <span className="text-sm font-bold text-slate-900">Demo Credentials</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => fillDemo(role)}
                  className={cn(
                    "px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all border active:scale-95",
                    selectedRole.id === role.id
                      ? `${role.color} text-white border-transparent shadow-lg shadow-current/20`
                      : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"
                  )}
                >
                  {role.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Side: Login Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="glass p-8 md:p-12 rounded-[2.5rem] shadow-2xl border-white/50"
        >
          <div className="text-center mb-10 lg:hidden">
            <div className="relative w-24 h-24 mx-auto mb-4">
              <Image src="/DE_Logo.png" alt="DE Logo" fill sizes="160px" className="object-contain filter drop-shadow-md" />
            </div>
          </div>

          <div className="mb-10">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h1>
            <p className="text-slate-500">Sign in to continue your learning journey.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@school.com"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-slate-200 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-bold text-slate-700">Password</label>
                <button type="button" className="text-xs font-bold text-brand-blue hover:underline">Forgot?</button>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-slate-200 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 rounded-2xl bg-slate-900 text-white font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-3 group relative overflow-hidden active:scale-[0.98]"
              >
                <AnimatePresence mode="wait">
                  {isLoading ? (
                    <motion.div
                      key="loader"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"
                    />
                  ) : (
                    <motion.div
                      key="text"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      Login as {selectedRole.label}
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </form>

          {/* Mobile Demo Credentials */}
          <div className="mt-10 pt-10 border-t border-slate-100 lg:hidden">
             <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-5 h-5 text-yellow-500" />
              <span className="text-sm font-bold text-slate-900">Demo Credentials</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => fillDemo(role)}
                  className={cn(
                    "px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all border",
                    selectedRole.id === role.id
                      ? `${role.color} text-white border-transparent shadow-lg shadow-current/20`
                      : "bg-white text-slate-500 border-slate-200"
                  )}
                >
                  {role.label}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-10 text-center text-sm text-slate-500">
            Don&apos;t have an account?{" "}
            <Link href="/" className="font-bold text-brand-blue hover:underline">Contact Sales</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
