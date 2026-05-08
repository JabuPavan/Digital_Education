"use client";
import { Bell, Search } from "lucide-react";

interface DashboardHeaderProps {
  title: string;
  subtitle?: string;
  userName?: string;
  userAvatar?: string;
}

export default function DashboardHeader({ title, subtitle, userName = "Admin", userAvatar }: DashboardHeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-10">
      <div>
        <h1 className="text-lg font-bold text-slate-900">{title}</h1>
        {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-400">
          <Search className="w-4 h-4" />
          <span className="text-sm">Search...</span>
        </div>

        {/* Notifications */}
        <button className="relative w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 border-2 border-white" />
        </button>

        {/* Avatar */}
        <div className="flex items-center gap-3 cursor-pointer">
          {userAvatar ? (
            <img src={userAvatar} alt={userName} className="w-9 h-9 rounded-xl object-cover" />
          ) : (
            <div className="w-9 h-9 rounded-xl bg-brand-blue text-white flex items-center justify-center font-bold text-sm">
              {userName.charAt(0)}
            </div>
          )}
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-slate-800">{userName}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
