"use client";
import Link from "next/link";
import { Globe, Link as LinkIcon, Mail, Play } from "lucide-react";

const links = {
  Product: ["Features", "Pricing", "Teacher Studio", "Student App", "Parent Dashboard"],
  Company: ["About Us", "Blog", "Careers", "Press Kit", "Contact"],
  Support: ["Help Center", "Community", "API Docs", "Status", "Privacy Policy"],
};

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center text-white font-bold text-xl shadow-lg">
                ED
              </div>
              <div>
                <p className="font-bold text-lg leading-tight">Education Over Digital</p>
                <p className="text-slate-500 text-xs">Visual Learning Platform</p>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-8">
              Transforming Traditional Education into Visual Digital Learning for the next generation of students.
            </p>
            <div className="flex gap-3">
              {[Globe, LinkIcon, Mail, Play].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-widest">{section}</h4>
              <ul className="space-y-3">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-slate-400 text-sm hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© 2024 ED – Education Over Digital. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
