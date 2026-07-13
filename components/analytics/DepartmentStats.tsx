"use client";

import { motion } from "framer-motion";
import { Users, IndianRupee, Star } from "lucide-react";
import { departmentStats } from "@/data/analytics";
import { cn } from "@/lib/utils";

const MAX_PATIENTS = 4000;

export default function DepartmentStats() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl border border-white/70 bg-white/90 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl"
    >
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Department Statistics
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Patient load, revenue, and satisfaction by department
        </p>
      </div>

      {/* Column headers */}
      <div className="mb-4 grid grid-cols-12 gap-4 px-1">
        <span className="col-span-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Department
        </span>
        <span className="col-span-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Patient Load
        </span>
        <span className="col-span-2 text-xs font-semibold uppercase tracking-wider text-slate-400 text-right">
          Patients
        </span>
        <span className="col-span-2 text-xs font-semibold uppercase tracking-wider text-slate-400 text-right">
          Revenue
        </span>
        <span className="col-span-1 text-xs font-semibold uppercase tracking-wider text-slate-400 text-right">
          Sat.
        </span>
      </div>

      {/* Divider */}
      <div className="mb-5 h-px bg-gradient-to-r from-slate-200 via-slate-100 to-transparent" />

      {/* Rows */}
      <div className="space-y-5">
        {departmentStats.map((dept, i) => {
          const widthPct = Math.round((dept.patients / MAX_PATIENTS) * 100);

          return (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group grid grid-cols-12 items-center gap-4 rounded-2xl px-1 py-2 transition-colors duration-200 hover:bg-slate-50"
            >
              {/* Department name */}
              <div className="col-span-3 flex items-center gap-2.5">
                <span
                  className={cn(
                    "h-3 w-3 shrink-0 rounded-full",
                    dept.bgColor
                  )}
                />
                <span className="truncate text-sm font-semibold text-slate-800">
                  {dept.name}
                </span>
              </div>

              {/* Progress bar */}
              <div className="col-span-4">
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    className={cn("h-full rounded-full", dept.bgColor)}
                    style={{ width: `${widthPct}%` }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${widthPct}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.8,
                      delay: i * 0.07 + 0.2,
                      ease: "easeOut",
                    }}
                  />
                </div>
              </div>

              {/* Patients */}
              <div className="col-span-2 flex items-center justify-end gap-1.5">
                <Users size={13} className="text-slate-400" />
                <span className="text-sm font-semibold text-slate-700">
                  {dept.patients.toLocaleString()}
                </span>
              </div>

              {/* Revenue */}
              <div className="col-span-2 flex items-center justify-end gap-1">
                <IndianRupee size={13} className="text-slate-400" />
                <span className="text-sm font-semibold text-slate-700">
                  {dept.revenue.replace("₹", "")}
                </span>
              </div>

              {/* Satisfaction */}
              <div className="col-span-1 flex items-center justify-end gap-1">
                <Star size={12} className="fill-amber-400 text-amber-400" />
                <span
                  className={cn(
                    "text-sm font-bold",
                    dept.satisfaction >= 95
                      ? "text-emerald-600"
                      : dept.satisfaction >= 90
                        ? "text-blue-600"
                        : "text-amber-600"
                  )}
                >
                  {dept.satisfaction}%
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
