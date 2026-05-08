"use client";
import { motion } from "framer-motion";
import { TrendingUp, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  changePositive?: boolean;
  icon: LucideIcon;
  iconColor?: string;
  delay?: number;
}

export default function StatCard({ title, value, change, changePositive = true, icon: Icon, iconColor = "bg-brand-blue", delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-lg transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg", iconColor)}>
          <Icon className="w-6 h-6" />
        </div>
        {change && (
          <span className={cn(
            "text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1",
            changePositive ? "text-green-600 bg-green-50" : "text-red-500 bg-red-50"
          )}>
            <TrendingUp className={cn("w-3 h-3", !changePositive && "rotate-180")} />
            {change}
          </span>
        )}
      </div>
      <p className="text-3xl font-bold text-slate-900 mb-1">{value}</p>
      <p className="text-sm text-slate-500">{title}</p>
    </motion.div>
  );
}
