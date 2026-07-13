"use client";

import { motion } from "framer-motion";
import {
  CalendarCheck,
  IndianRupee,
  UserPlus,
  FileText,
  UserCog,
  AlertTriangle,
  LucideIcon,
} from "lucide-react";
import { recentActivity, ActivityItem } from "@/data/analytics";
import { cn } from "@/lib/utils";

// ─── Icon registry ────────────────────────────────────────────
const iconMap: Record<ActivityItem["type"], LucideIcon> = {
  appointment: CalendarCheck,
  payment: IndianRupee,
  patient: UserPlus,
  report: FileText,
  doctor: UserCog,
  alert: AlertTriangle,
};

// ─── Status styles ────────────────────────────────────────────
const statusStyles: Record<
  ActivityItem["status"],
  { dot: string; icon: string; bg: string; border: string }
> = {
  success: {
    dot: "bg-emerald-500",
    icon: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
  },
  info: {
    dot: "bg-blue-500",
    icon: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
  warning: {
    dot: "bg-amber-500",
    icon: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  error: {
    dot: "bg-rose-500",
    icon: "text-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-200",
  },
};

export default function RecentActivity() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="rounded-3xl border border-white/70 bg-white/90 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl"
    >
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Recent Activity</h2>
          <p className="mt-1 text-sm text-slate-500">
            Live feed of events across the platform
          </p>
        </div>

        {/* Live badge */}
        <span className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Live
        </span>
      </div>

      {/* Activity list */}
      <div className="space-y-1">
        {recentActivity.map((item, i) => {
          const Icon = iconMap[item.type];
          const styles = statusStyles[item.status];

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="group flex gap-4 rounded-2xl px-4 py-4 transition-colors duration-200 hover:bg-slate-50"
            >
              {/* Icon */}
              <div
                className={cn(
                  "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border",
                  styles.bg,
                  styles.border
                )}
              >
                <Icon size={17} className={styles.icon} />
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col gap-0.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                  <span className="shrink-0 text-xs font-medium text-slate-400">
                    {item.time}
                  </span>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Status dot */}
              <div className="flex items-center">
                <span
                  className={cn(
                    "h-2 w-2 shrink-0 rounded-full",
                    styles.dot
                  )}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-6 border-t border-slate-100 pt-5 text-center">
        <button className="text-sm font-semibold text-blue-600 transition-colors duration-200 hover:text-blue-800">
          View All Activity →
        </button>
      </div>
    </motion.section>
  );
}
