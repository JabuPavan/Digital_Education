"use client";

import React from "react";
import { motion } from "framer-motion";
import { Video, Box, BookOpen, Trophy, BarChart3, Users } from "lucide-react";

const features = [
  {
    title: "2D Animated Lessons",
    description: "Complex topics explained through engaging storytelling and character-based animation.",
    icon: Video,
    color: "bg-blue-500",
  },
  {
    title: "3D Visual Simulations",
    description: "Interact with anatomy, physics experiments, and mathematical models in full 3D.",
    icon: Box,
    color: "bg-purple-500",
  },
  {
    title: "Topic-wise Paths",
    description: "Personalized learning journeys that adapt to each student's pace and style.",
    icon: BookOpen,
    color: "bg-cyan-500",
  },
  {
    title: "Gamified Achievements",
    description: "Earn XP, collect badges, and maintain streaks to make learning addictive.",
    icon: Trophy,
    color: "bg-orange-500",
  },
  {
    title: "Smart Analytics",
    description: "Detailed insights for parents and teachers to track growth and identify weak areas.",
    icon: BarChart3,
    color: "bg-indigo-500",
  },
  {
    title: "Multi-Tenant SaaS",
    description: "Every school gets its own branded ecosystem to manage students and content.",
    icon: Users,
    color: "bg-emerald-500",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative overflow-hidden bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Choose <span className="text-brand-blue">DE?</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We are redefining how the next generation learns by combining high-end 
            visuals with proven pedagogical techniques.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 rounded-3xl glass hover:bg-white hover:shadow-2xl hover:shadow-brand-blue/10 transition-all duration-300 border border-slate-100"
            >
              <div className={`${feature.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-current/20 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
