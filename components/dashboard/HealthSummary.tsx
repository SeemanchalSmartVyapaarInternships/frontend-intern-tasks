"use client";

import {
  HeartPulse,
  Droplets,
  Activity,
  Thermometer,
} from "lucide-react";

import Card from "@/components/ui/Card";
import FadeIn from "@/components/ui/Fadein";

const healthData = [
  {
    title: "Heart Rate",
    value: "78 bpm",
    progress: 78,
    icon: HeartPulse,
    color: "text-red-500",
    bg: "bg-red-100",
    progressColor: "bg-red-500",
    status: "Normal",
  },
  {
    title: "Blood Pressure",
    value: "120 / 80",
    progress: 82,
    icon: Activity,
    color: "text-blue-600",
    bg: "bg-blue-100",
    progressColor: "bg-blue-600",
    status: "Stable",
  },
  {
    title: "Blood Oxygen",
    value: "98%",
    progress: 98,
    icon: Droplets,
    color: "text-cyan-600",
    bg: "bg-cyan-100",
    progressColor: "bg-cyan-500",
    status: "Excellent",
  },
  {
    title: "Temperature",
    value: "98.6°F",
    progress: 90,
    icon: Thermometer,
    color: "text-amber-600",
    bg: "bg-amber-100",
    progressColor: "bg-amber-500",
    status: "Normal",
  },
];

export default function HealthSummary() {
  return (
    <FadeIn delay={0.4}>
      <Card hover>
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">
            Health Summary
          </h2>

          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
            Live
          </span>
        </div>

        <div className="space-y-5">
          {healthData.map((item, index) => {
            const Icon = item.icon;

            return (
              <FadeIn
                key={item.title}
                delay={0.5 + index * 0.1}
              >
                <div className="rounded-2xl border border-slate-100 bg-white/60 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:bg-white hover:shadow-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.bg}`}
                      >
                        <Icon
                          size={22}
                          className={item.color}
                        />
                      </div>

                      <div>
                        <p className="text-sm text-slate-500">
                          {item.title}
                        </p>

                        <h3 className="font-semibold text-slate-900">
                          {item.value}
                        </h3>
                      </div>
                    </div>

                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                      {item.status}
                    </span>
                  </div>

                  {/* Progress */}
                  <div className="mt-4">
                    <div className="mb-2 flex justify-between text-xs text-slate-500">
                      <span>Health Score</span>
                      <span>{item.progress}%</span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${item.progressColor}`}
                        style={{
                          width: `${item.progress}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Card>
    </FadeIn>
  );
}