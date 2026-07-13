"use client";

import { motion } from "framer-motion";
import { CalendarCheck, XCircle, CheckCircle2 } from "lucide-react";
import { appointmentData } from "@/data/analytics";

const MAX_COUNT = 80;

export default function AppointmentChart() {
  const totalWeek = appointmentData.reduce((s, d) => s + d.count, 0);
  const totalCompleted = appointmentData.reduce((s, d) => s + d.completed, 0);
  const totalCancelled = appointmentData.reduce((s, d) => s + d.cancelled, 0);

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="rounded-3xl border border-white/70 bg-white/90 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl"
    >
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Weekly Appointments
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Completed vs. cancelled — this week
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
            <span className="text-xs font-medium text-slate-500">Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="text-xs font-medium text-slate-500">Cancelled</span>
          </div>
        </div>
      </div>

      {/* Stacked bar chart */}
      <div className="flex items-end gap-3" style={{ height: 240 }}>
        {appointmentData.map((d, i) => {
          const completedPct = (d.completed / MAX_COUNT) * 100;
          const cancelledPct = (d.cancelled / MAX_COUNT) * 100;

          return (
            <div
              key={d.day}
              className="group relative flex flex-1 flex-col items-center justify-end gap-1.5"
              style={{ height: "100%" }}
            >
              {/* Tooltip */}
              <div className="pointer-events-none absolute -top-[72px] left-1/2 z-10 -translate-x-1/2 scale-0 rounded-2xl border border-slate-100 bg-white p-3 shadow-lg transition-transform duration-200 group-hover:scale-100">
                <p className="whitespace-nowrap text-[11px] font-bold text-slate-800">
                  {d.day}: {d.count} total
                </p>
                <p className="whitespace-nowrap text-[10px] text-blue-600">
                  ✓ {d.completed} completed
                </p>
                <p className="whitespace-nowrap text-[10px] text-rose-500">
                  ✕ {d.cancelled} cancelled
                </p>
              </div>

              {/* Stacked bars */}
              <div className="flex w-full flex-col items-center justify-end gap-0.5" style={{ height: "90%" }}>
                {/* Cancelled bar (top) */}
                <motion.div
                  className="w-full overflow-hidden rounded-t-lg bg-rose-400"
                  style={{ height: `${cancelledPct}%` }}
                  initial={{ scaleY: 0, originY: 1 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.06 + 0.15, ease: "easeOut" }}
                />
                {/* Completed bar (bottom) */}
                <motion.div
                  className="w-full overflow-hidden rounded-b-lg bg-gradient-to-t from-blue-600 to-cyan-400"
                  style={{ height: `${completedPct}%` }}
                  initial={{ scaleY: 0, originY: 1 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: i * 0.06, ease: "easeOut" }}
                >
                  <div className="h-full w-full bg-gradient-to-b from-white/20 to-transparent" />
                </motion.div>
              </div>

              {/* Day label */}
              <span className="text-xs font-medium text-slate-500">{d.day}</span>
            </div>
          );
        })}
      </div>

      {/* Weekly summary */}
      <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-100 pt-6">
        <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
          <CalendarCheck size={18} className="text-slate-500" />
          <div>
            <p className="text-xs font-medium text-slate-500">Total</p>
            <p className="text-lg font-bold text-slate-900">{totalWeek}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-blue-50 p-4">
          <CheckCircle2 size={18} className="text-blue-600" />
          <div>
            <p className="text-xs font-medium text-slate-500">Completed</p>
            <p className="text-lg font-bold text-blue-700">{totalCompleted}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-rose-50 p-4">
          <XCircle size={18} className="text-rose-500" />
          <div>
            <p className="text-xs font-medium text-slate-500">Cancelled</p>
            <p className="text-lg font-bold text-rose-600">{totalCancelled}</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
