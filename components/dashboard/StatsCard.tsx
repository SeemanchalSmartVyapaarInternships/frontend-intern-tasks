"use client";

import {
  LucideIcon,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

import Card from "@/components/ui/Card";
import FadeIn from "@/components/ui/Fadein";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
  iconColor?: string;
  iconBg?: string;
  trend?: "up" | "down";
  delay?: number;
}

export default function StatsCard({
  title,
  value,
  change,
  icon: Icon,
  iconColor = "text-blue-600",
  iconBg = "bg-blue-100",
  trend = "up",
  delay = 0,
}: StatsCardProps) {
  return (
    <FadeIn delay={delay}>
      <Card
        hover
        className="group relative overflow-hidden"
      >
        {/* Decorative Glow */}
        <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/40 blur-2xl" />

        <div className="relative flex items-center justify-between">
          {/* Left */}
          <div>
            <p className="text-sm font-medium tracking-wide text-slate-500">
              {title}
            </p>

            <h3 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
              {value}
            </h3>

            <div
              className={`mt-4 flex items-center gap-2 text-sm font-semibold ${
                trend === "up"
                  ? "text-emerald-600"
                  : "text-red-600"
              }`}
            >
              {trend === "up" ? (
                <TrendingUp size={16} />
              ) : (
                <TrendingDown size={16} />
              )}

              <span>{change}</span>
            </div>
          </div>

          {/* Icon */}
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-2xl ${iconBg}
            shadow-md transition-all duration-300
            group-hover:scale-110
            group-hover:rotate-6`}
          >
            <Icon
              size={30}
              className={iconColor}
            />
          </div>
        </div>
      </Card>
    </FadeIn>
  );
}