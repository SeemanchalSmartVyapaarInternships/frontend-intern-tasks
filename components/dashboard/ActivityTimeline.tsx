"use client";

import Card from "@/components/ui/Card";
import FadeIn from "@/components/ui/Fadein";

import {
  Clock3,
  CalendarDays,
  UserRound,
  FileText,
  HeartPulse,
} from "lucide-react";

import { timeline } from "@/data/dashboard";

const icons = [
  {
    icon: CalendarDays,
    bg: "bg-blue-100",
    color: "text-blue-600",
  },
  {
    icon: UserRound,
    bg: "bg-emerald-100",
    color: "text-emerald-600",
  },
  {
    icon: FileText,
    bg: "bg-amber-100",
    color: "text-amber-600",
  },
  {
    icon: HeartPulse,
    bg: "bg-red-100",
    color: "text-red-500",
  },
];

export default function ActivityTimeline() {
  return (
    <FadeIn delay={0.6}>
      <Card hover>
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock3
              className="text-blue-600"
              size={20}
            />

            <h2 className="text-xl font-semibold">
              Activity Timeline
            </h2>
          </div>

          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            Today
          </span>
        </div>

        <div className="relative pl-3">
          {timeline.map((activity, index) => {
            const item = icons[index % icons.length];
            const Icon = item.icon;

            return (
              <FadeIn
                key={index}
                delay={0.7 + index * 0.1}
              >
                <div className="relative flex gap-5 pb-8 last:pb-0">
                  {/* Timeline */}
                  <div className="relative flex flex-col items-center">
                    <div className="z-10 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 ring-4 ring-blue-100">
                      <div className="h-2 w-2 rounded-full bg-white" />
                    </div>

                    {index !== timeline.length - 1 && (
                      <div className="absolute top-5 h-full w-0.5 bg-gradient-to-b from-blue-200 to-slate-200" />
                    )}
                  </div>

                  {/* Activity */}
                  <div className="flex-1 rounded-2xl border border-slate-100 bg-white/60 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:bg-white hover:shadow-md">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-4">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.bg}`}
                        >
                          <Icon
                            size={20}
                            className={item.color}
                          />
                        </div>

                        <div>
                          <h3 className="font-semibold text-slate-800">
                            {activity}
                          </h3>

                          <p className="mt-1 text-sm text-slate-500">
                            Today
                          </p>
                        </div>
                      </div>

                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                        Completed
                      </span>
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