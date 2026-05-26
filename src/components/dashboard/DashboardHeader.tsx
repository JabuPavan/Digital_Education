"use client";
import Image from "next/image";
import Link from "next/link";
import { Bell, Search, Menu, ArrowLeft } from "lucide-react";

interface DashboardHeaderProps {
  title: string;
  subtitle?: string;
  userName?: string;
  userAvatar?: string;
  onMenuClick?: () => void;
}

export default function DashboardHeader({ title, subtitle, userName = "Admin", userAvatar, onMenuClick }: DashboardHeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-4 md:px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        {onMenuClick && (
          <button 
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-500 hover:bg-slate-100 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        <div>
          <h1 className="text-sm md:text-lg font-bold text-slate-900 truncate max-w-[150px] md:max-w-none">{title}</h1>
          {subtitle && <p className="text-[10px] md:text-xs text-slate-500 truncate max-w-[150px] md:max-w-none">{subtitle}</p>}
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        {/* Search - Hidden on mobile */}
        <div className="hidden xl:flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-400 focus-within:border-brand-blue/30 transition-all">
          <Search className="w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-transparent border-none outline-none text-sm text-slate-800 placeholder:text-slate-400 w-32 focus:w-48 transition-all"
          />
        </div>

        {/* Exit to Website */}
        <Link 
          href="/" 
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-50 border border-slate-150 hover:bg-slate-100 text-slate-600 hover:text-slate-900 font-bold text-[10px] md:text-xs transition-all active:scale-95 shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Exit to Website</span>
          <span className="sm:hidden">Exit</span>
        </Link>

        {/* Notifications */}
        <button className="relative w-9 h-9 md:w-10 md:h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors">
          <Bell className="w-4 h-4 md:w-5 md:h-5" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-red-500 border-2 border-white" />
        </button>

        {/* Avatar */}
        <div className="flex items-center gap-2 md:gap-3 cursor-pointer group">
          {userAvatar ? (
            <div className="relative w-8 h-8 md:w-9 md:h-9 rounded-xl overflow-hidden border border-slate-100">
              <Image src={userAvatar} alt={userName} fill sizes="36px" className="object-cover group-hover:scale-110 transition-transform" />
            </div>
          ) : (
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-xl bg-brand-blue text-white flex items-center justify-center font-bold text-xs md:text-sm shadow-sm group-hover:shadow-md transition-all">
              {userName.charAt(0)}
            </div>
          )}
          <div className="hidden sm:block">
            <p className="text-xs md:text-sm font-semibold text-slate-800 group-hover:text-brand-blue transition-colors truncate max-w-[80px] md:max-w-none">{userName}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

