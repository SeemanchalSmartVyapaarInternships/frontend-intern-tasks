"use client";

import { motion } from "framer-motion";
import { TrendingUp, Target } from "lucide-react";
import { revenueData } from "@/data/analytics";

const MAX_REVENUE = 900000;

function formatRevenue(value: number) {
  return `₹${(value / 100000).toFixed(1)}L`;
}

export default function RevenueChart() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl border border-white/70 bg-white/90 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl"
    >
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Revenue Trend</h2>
          <p className="mt-1 text-sm text-slate-500">
            Monthly revenue vs. targets — Jan to Jul 2026
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500" />
            <span className="text-xs font-medium text-slate-500">Revenue</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-slate-300" />
            <span className="text-xs font-medium text-slate-500">Target</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="relative">
        {/* Y-axis grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between pb-10 pointer-events-none">
          {[100, 75, 50, 25, 0].map((pct) => (
            <div key={pct} className="flex items-center gap-3">
              <span className="w-10 shrink-0 text-right text-[11px] font-medium text-slate-400">
                {pct > 0 ? formatRevenue((MAX_REVENUE * pct) / 100) : "0"}
              </span>
              <div className="flex-1 border-t border-dashed border-slate-100" />
            </div>
          ))}
        </div>

        {/* Bars */}
        <div className="ml-14 flex items-end gap-3 pb-10 pt-8" style={{ height: 280 }}>
          {revenueData.map((d, i) => {
            const revPct = (d.revenue / MAX_REVENUE) * 100;
            const tgtPct = (d.target / MAX_REVENUE) * 100;

            return (
              <div
                key={d.month}
                className="group relative flex flex-1 flex-col items-center justify-end gap-1.5"
                style={{ height: "100%" }}
              >
                {/* Tooltip */}
                <div className="pointer-events-none absolute -top-14 left-1/2 z-10 -translate-x-1/2 scale-0 rounded-2xl border border-slate-100 bg-white px-3 py-2 shadow-lg transition-transform duration-200 group-hover:scale-100">
                  <p className="whitespace-nowrap text-[11px] font-semibold text-slate-800">
                    {formatRevenue(d.revenue)}
                  </p>
                  <p className="whitespace-nowrap text-[10px] text-slate-400">
                    Target: {formatRevenue(d.target)}
                  </p>
                </div>

                {/* Target dotted line indicator */}
                <div
                  className="relative w-full"
                  style={{ height: `${tgtPct}%` }}
                >
                  <div className="absolute bottom-0 left-1/2 h-px w-full -translate-x-1/2 border-t-2 border-dashed border-slate-300" />
                </div>

                {/* Revenue bar */}
                <motion.div
                  className="relative w-full overflow-hidden rounded-t-xl bg-gradient-to-t from-emerald-500 to-teal-400"
                  style={{ height: `${revPct}%` }}
                  initial={{ scaleY: 0, originY: 1 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.07, ease: "easeOut" }}
                >
                  {/* Shine */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white/25 to-transparent" />
                </motion.div>

                {/* Month label */}
                <span className="mt-1 text-xs font-medium text-slate-500">
                  {d.month}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary row */}
      <div className="mt-4 flex flex-wrap gap-6 border-t border-slate-100 pt-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100">
            <TrendingUp size={18} className="text-emerald-600" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Best Month</p>
            <p className="text-sm font-bold text-slate-900">July — ₹8.42L</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-100">
            <Target size={18} className="text-blue-600" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Avg vs Target</p>
            <p className="text-sm font-bold text-slate-900">+4.8% above</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
