"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Priya Sharma",
    role: "Principal, Delhi Public School",
    avatar: "https://i.pravatar.cc/80?img=47",
    quote: "DE transformed our classrooms. Students who used to sleep through lectures now compete to finish lessons first. The 3D simulations are absolutely mind-blowing.",
    rating: 5,
  },
  {
    name: "Rahul Mehra",
    role: "Parent of Class 8 Student",
    avatar: "https://i.pravatar.cc/80?img=12",
    quote: "For the first time, my son is excited about science. He explained the circulatory system to me using what he learned on DE. The parent dashboard keeps me fully informed.",
    rating: 5,
  },
  {
    name: "Ananya Krishnan",
    role: "Mathematics Teacher, Ryan International",
    avatar: "https://i.pravatar.cc/80?img=32",
    quote: "The Teacher Studio is incredible. I can create interactive lessons in minutes. My students' test scores have gone up 40% since we switched to visual learning.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    role: "School Admin, Lotus Valley",
    avatar: "https://i.pravatar.cc/80?img=52",
    quote: "Managing 1,200 students and 80 teachers is now effortless. The analytics tell me exactly which subjects need attention before parents even notice.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-yellow-100 text-yellow-700 text-xs font-bold uppercase tracking-widest mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Loved by <span className="text-gradient">Educators Everywhere</span>
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Real words from real schools, parents, and teachers who are transforming education with DE.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="bg-white border border-slate-100 rounded-3xl p-8 hover:shadow-2xl hover:shadow-brand-blue/5 transition-all duration-300 relative"
            >
              <Quote className="absolute top-8 right-8 w-8 h-8 text-slate-100" />
              
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              
              <p className="text-slate-700 leading-relaxed mb-8 text-base italic">&ldquo;{t.quote}&rdquo;</p>
              
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-slate-100">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-bold text-slate-900">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
