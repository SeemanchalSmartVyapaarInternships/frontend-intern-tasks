"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Users,
  IndianRupee,
  CalendarCheck,
  Star,
  LucideIcon,
} from "lucide-react";
import { KpiStat } from "@/data/analytics";
import { cn } from "@/lib/utils";

// ─── Icon registry ────────────────────────────────────────────
const iconMap: Record<string, LucideIcon> = {
  Users,
  IndianRupee,
  CalendarCheck,
  Star,
};

// ─── Color palette ────────────────────────────────────────────
const colorMap = {
  blue: {
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    gradient: "from-blue-500 to-cyan-500",
    ring: "ring-blue-200",
    badge: "bg-blue-50 text-blue-700 border-blue-200",
  },
  emerald: {
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    gradient: "from-emerald-500 to-teal-500",
    ring: "ring-emerald-200",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  violet: {
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
    gradient: "from-violet-500 to-purple-500",
    ring: "ring-violet-200",
    badge: "bg-violet-50 text-violet-700 border-violet-200",
  },
  amber: {
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    gradient: "from-amber-500 to-orange-500",
    ring: "ring-amber-200",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
  },
};

interface StatCardProps {
  stat: KpiStat;
  index: number;
}

export default function StatCard({ stat, index }: StatCardProps) {
  const Icon = iconMap[stat.icon] ?? Users;
  const colors = colorMap[stat.color];
  const isUp = stat.changeType === "up";
  const isDown = stat.changeType === "down";

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      whileHover={{ y: -4, scale: 1.015 }}
      className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/90 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl transition-shadow duration-300 hover:shadow-[0_20px_60px_rgba(59,130,246,0.14)]"
    >
      {/* Decorative gradient blob */}
      <div
        className={cn(
          "absolute -right-6 -top-6 h-28 w-28 rounded-full bg-gradient-to-br opacity-10 blur-2xl transition-opacity duration-300 group-hover:opacity-20",
          colors.gradient
        )}
      />

      {/* Top row: icon + change badge */}
      <div className="flex items-start justify-between">
        {/* Icon */}
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-2xl ring-4",
            colors.iconBg,
            colors.ring
          )}
        >
          <Icon size={22} className={colors.iconColor} />
        </div>

        {/* Change badge */}
        <span
          className={cn(
            "flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold",
            isUp
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : isDown
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-slate-200 bg-slate-50 text-slate-600"
          )}
        >
          {isUp ? (
            <TrendingUp size={12} />
          ) : isDown ? (
            <TrendingDown size={12} />
          ) : null}
          {stat.change}
        </span>
      </div>

      {/* Value */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
        className="mt-5 text-3xl font-bold tracking-tight text-slate-900"
      >
        {stat.value}
      </motion.p>

      {/* Label */}
      <p className="mt-1 text-sm font-medium text-slate-500">{stat.label}</p>

      {/* Bottom accent bar */}
      <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-slate-100">
        <motion.div
          className={cn("h-full rounded-full bg-gradient-to-r", colors.gradient)}
          initial={{ width: 0 }}
          animate={{ width: "75%" }}
          transition={{ duration: 0.9, delay: index * 0.1 + 0.3, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}
