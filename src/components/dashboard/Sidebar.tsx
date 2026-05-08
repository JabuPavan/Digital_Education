"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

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
}

export default function Sidebar({ title, subtitle, navItems, accentColor = "from-brand-blue to-brand-purple" }: SidebarProps) {
  const pathname = usePathname();
  return (
    <aside className="w-72 min-h-screen bg-white border-r border-slate-100 flex flex-col shadow-sm sticky top-0">
      {/* Brand */}
      <div className="p-6 border-b border-slate-100">
        <Link href="/" className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${accentColor} flex items-center justify-center text-white font-bold shadow-lg`}>
            ED
          </div>
          <div>
            <p className="font-bold text-sm text-slate-900 leading-tight">{title}</p>
            <p className="text-xs text-slate-500">{subtitle}</p>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                active
                  ? "bg-brand-blue/10 text-brand-blue"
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
        <Link href="/" className="flex items-center gap-2 text-xs text-slate-400 hover:text-slate-600 transition-colors">
          ← Back to Home
        </Link>
      </div>
    </aside>
  );
}
