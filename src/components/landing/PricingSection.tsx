"use client";
import { motion } from "framer-motion";
import { Check, Zap, Brain, Star } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Basic Visual Learning",
    price: "₹50",
    unit: "/ student / subject",
    description: "Perfect for schools starting their digital journey",
    icon: Zap,
    color: "from-blue-500 to-cyan-400",
    badge: null,
    features: [
      "Topic-wise 2D animated lessons",
      "Progress tracking dashboard",
      "Teacher content management",
      "Student quiz system",
      "Basic performance reports",
      "Email support",
    ],
    cta: "Get Started",
    ctaClass: "bg-slate-900 text-white hover:bg-slate-800",
  },
  {
    name: "Premium Visual Learning",
    price: "₹80",
    unit: "/ student / subject",
    description: "The complete visual learning experience",
    icon: Star,
    color: "from-brand-blue to-brand-purple",
    badge: "Most Popular",
    features: [
      "Everything in Basic",
      "Interactive 3D simulations",
      "Parent monitoring dashboard",
      "Advanced analytics & reports",
      "Gamification & XP system",
      "Achievement badges & streaks",
      "Live class integration",
      "Priority support",
    ],
    cta: "Start Free Trial",
    ctaClass: "bg-gradient-to-r from-brand-blue to-brand-purple text-white shadow-xl shadow-brand-blue/30 hover:opacity-90",
  },
  {
    name: "AI Smart Learning",
    price: "₹120",
    unit: "/ student / subject",
    description: "AI-powered personalized education at scale",
    icon: Brain,
    color: "from-purple-500 to-pink-500",
    badge: "Coming Soon",
    features: [
      "Everything in Premium",
      "AI doubt assistant (24/7)",
      "Personalized learning paths",
      "Smart AI assessments",
      "AI-generated quiz banks",
      "Voice-based teaching mode",
      "Regional language support",
      "Dedicated account manager",
    ],
    cta: "Join Waitlist",
    ctaClass: "bg-purple-50 text-purple-700 border-2 border-purple-200 hover:bg-purple-100",
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-widest mb-4">
            Transparent Pricing
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Plans for Every <span className="text-gradient">School</span>
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Pay only for what you use — per student, per subject. No hidden fees. No long-term lock-in.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative rounded-[2.5rem] border p-8 flex flex-col ${plan.badge === "Most Popular" ? "border-brand-blue shadow-2xl shadow-brand-blue/10 ring-2 ring-brand-blue/20 scale-105" : "border-slate-100 hover:shadow-xl"} transition-all duration-300`}
            >
              {plan.badge && (
                <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap ${plan.badge === "Most Popular" ? "bg-brand-blue text-white" : "bg-purple-100 text-purple-700"}`}>
                  {plan.badge}
                </div>
              )}

              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center text-white mb-6 shadow-lg`}>
                <plan.icon className="w-7 h-7" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
              <p className="text-slate-500 text-sm mb-6">{plan.description}</p>

              <div className="mb-8">
                <span className="text-5xl font-bold text-slate-900">{plan.price}</span>
                <span className="text-slate-500 text-sm ml-2">{plan.unit}</span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-3 text-sm text-slate-600">
                    <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <Link href="/login">
                <button className={`w-full py-4 rounded-2xl font-bold text-sm transition-all ${plan.ctaClass}`}>
                  {plan.cta}
                </button>
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-slate-400 text-sm mt-12">
          All plans include onboarding support, software updates, and 99.9% uptime guarantee.
        </p>
      </div>
    </section>
  );
}
