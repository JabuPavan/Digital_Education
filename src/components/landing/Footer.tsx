"use client";
import Link from "next/link";
import Image from "next/image";
import { Globe, Link as LinkIcon, Mail, Play } from "lucide-react";

const links = {
  Product: ["Features", "Pricing", "Teacher Studio", "Student App", "Parent Dashboard"],
  Company: ["About Us", "Blog", "Careers", "Press Kit", "Contact"],
  Support: ["Help Center", "Community", "API Docs", "Status", "Privacy Policy"],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 mb-20">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-4 mb-8 group">
              <div className="relative w-20 h-20 transition-transform duration-500 group-hover:scale-110">
                <Image 
                  src="/DE_Logo.png" 
                  alt="DE Logo" 
                  fill
                  className="object-contain filter drop-shadow-md" 
                />
              </div>
              <div>
                <p className="font-bold text-2xl tracking-tight leading-tight">Digital Education</p>
                <p className="text-brand-blue text-sm font-medium">Visual Learning Platform</p>
              </div>
            </Link>
            <p className="text-slate-400 text-base leading-relaxed max-w-sm mb-10">
              Transforming Traditional Education into Visual Digital Learning for the next generation of students and forward-thinking schools.
            </p>
            <div className="flex gap-4">
              {[Globe, LinkIcon, Mail, Play].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-blue/20 hover:border-brand-blue/30 transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-10">
            {Object.entries(links).map(([section, items]) => (
              <div key={section}>
                <h4 className="font-bold text-white mb-8 text-xs uppercase tracking-[0.2em]">{section}</h4>
                <ul className="space-y-4">
                  {items.map(item => (
                    <li key={item}>
                      <a href="#" className="text-slate-400 text-sm hover:text-white transition-colors flex items-center group">
                        <span className="w-0 h-px bg-brand-blue mr-0 transition-all group-hover:w-3 group-hover:mr-2" />
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-slate-500 font-medium">
          <p>© {currentYear} DE – Digital Education. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
