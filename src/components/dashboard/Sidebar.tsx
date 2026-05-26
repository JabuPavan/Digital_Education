"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LucideIcon, X, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

interface SidebarProps {
  title: string;
  subtitle: string;
  navItems: NavItem[];
  accentColor?: string;
  isOpen?: boolean;
  onClose?: () => void;
}

interface SidebarContentProps {
  title: string;
  subtitle: string;
  navItems: NavItem[];
  pathname: string;
  onClose?: () => void;
}

function SidebarContent({ title, subtitle, navItems, pathname, onClose }: SidebarContentProps) {
  return (
    <>
      {/* Brand */}
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-14 h-14 transition-transform group-hover:scale-110 duration-300">
            <Image src="/DE_Logo.png" alt="DE Logo" fill sizes="32px" className="object-contain filter drop-shadow-sm" />
          </div>
          <div>
            <p className="font-bold text-sm text-slate-900 leading-tight">{title}</p>
            <p className="text-xs text-slate-500">{subtitle}</p>
          </div>
        </Link>
        {onClose && (
          <button onClick={onClose} className="lg:hidden p-2 rounded-xl hover:bg-slate-100 text-slate-400 transition-colors">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                active
                  ? "bg-brand-blue/10 text-brand-blue shadow-sm"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon className={cn("w-5 h-5", active ? "text-brand-blue" : "text-slate-400")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-100">
        <Link 
          href="/" 
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-100 hover:text-slate-900 hover:border-slate-300 transition-all active:scale-[0.98]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Main Website
        </Link>
      </div>
    </>
  );
}

export default function Sidebar({ title, subtitle, navItems, isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-72 min-h-screen bg-white border-r border-slate-100 flex-col shadow-sm sticky top-0">
        <SidebarContent 
          title={title} 
          subtitle={subtitle} 
          navItems={navItems} 
          pathname={pathname} 
          onClose={onClose} 
        />
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute inset-y-0 left-0 w-72 bg-white flex flex-col shadow-2xl"
            >
              <SidebarContent 
                title={title} 
                subtitle={subtitle} 
                navItems={navItems} 
                pathname={pathname} 
                onClose={onClose} 
              />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
