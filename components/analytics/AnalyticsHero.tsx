"use client";

import { motion } from "framer-motion";
import { BarChart3, Download, RefreshCw } from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function AnalyticsHero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
    >
      {/* Background decorative orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500 opacity-10 blur-3xl" />
        <div className="absolute -bottom-20 left-10 h-64 w-64 rounded-full bg-violet-500 opacity-10 blur-3xl" />
        <div className="absolute right-1/3 top-1/2 h-40 w-40 rounded-full bg-emerald-500 opacity-8 blur-2xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Left — Title */}
        <div className="flex items-start gap-5">
          {/* Icon */}
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/30">
            <BarChart3 size={26} className="text-white" />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold text-white">
                Healthcare Analytics
              </h1>
              <Badge color="blue" size="md">
                Live
              </Badge>
            </div>

            <p className="mt-2 text-slate-400">
              Performance overview for{" "}
              <span className="font-semibold text-slate-200">July 2026</span> —
              MedcareX Hospital Network
            </p>

            {/* Quick stats inline */}
            <div className="mt-4 flex flex-wrap items-center gap-6">
              {[
                { label: "Uptime", value: "99.9%" },
                { label: "Active Doctors", value: "6" },
                { label: "Hospitals", value: "3" },
                { label: "Data Refresh", value: "5 min" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span className="text-xs font-medium text-slate-500">
                    {s.label}
                  </span>
                  <span className="text-sm font-bold text-slate-200">
                    {s.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right — Actions */}
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <button className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:text-white">
            <RefreshCw size={15} />
            Refresh
          </button>

          <Button
            size="sm"
            className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/30 hover:from-blue-600 hover:to-cyan-600"
          >
            <Download size={15} />
            Export Report
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
