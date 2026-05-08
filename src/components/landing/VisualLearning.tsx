"use client";
import { motion } from "framer-motion";
import { Atom, Globe2, FlaskConical, Calculator, BookOpen, Music } from "lucide-react";

const subjects = [
  { name: "Science", icon: FlaskConical, color: "from-blue-500 to-cyan-400", desc: "3D cell structures, human anatomy, gravity simulations" },
  { name: "Mathematics", icon: Calculator, color: "from-purple-500 to-pink-400", desc: "Motion-based equations, interactive graphs, geometry" },
  { name: "History", icon: Globe2, color: "from-orange-500 to-amber-400", desc: "Animated timelines, interactive maps, recreations" },
  { name: "Biology", icon: Atom, color: "from-green-500 to-emerald-400", desc: "Human body simulations, organ models, blood circulation" },
  { name: "English", icon: BookOpen, color: "from-indigo-500 to-blue-400", desc: "Storytelling, vocabulary visuals, grammar animations" },
  { name: "Computer Science", icon: Music, color: "from-rose-500 to-pink-400", desc: "Code visualizations, algorithm animations, logic trees" },
];

export default function VisualLearning() {
  return (
    <section id="visual" className="py-28 bg-white relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-brand-blue/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-brand-purple/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-bold uppercase tracking-widest mb-4">
            Visual Learning Revolution
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Every Subject. <span className="text-gradient">Visualized.</span>
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            From atoms to galaxies — our platform transforms every concept into an unforgettable visual experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject, i) => (
            <motion.div
              key={subject.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="relative group rounded-3xl border border-slate-100 p-8 hover:shadow-2xl hover:shadow-brand-blue/10 transition-all duration-300 bg-white overflow-hidden cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${subject.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${subject.color} flex items-center justify-center text-white mb-6 shadow-lg`}>
                <subject.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{subject.name}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{subject.desc}</p>
              <div className="mt-6 flex items-center gap-2 text-brand-blue text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                Explore lessons <span>→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
