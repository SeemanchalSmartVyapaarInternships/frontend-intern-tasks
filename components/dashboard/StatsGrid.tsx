"use client";

import {
  Users,
  UserRound,
  CalendarDays,
  Activity,
} from "lucide-react";

import StatsCard from "./StatsCard";

const stats = [
  {
    title: "Total Patients",
    value: "1,248",
    change: "+12% this month",
    icon: Users,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-100",
    delay: 0,
  },
  {
    title: "Active Doctors",
    value: "86",
    change: "+4 new doctors",
    icon: UserRound,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-100",
    delay: 0.1,
  },
  {
    title: "Appointments",
    value: "342",
    change: "+18 today",
    icon: CalendarDays,
    iconColor: "text-amber-600",
    iconBg: "bg-amber-100",
    delay: 0.2,
  },
  {
    title: "Emergency Cases",
    value: "17",
    change: "-6% today",
    icon: Activity,
    iconColor: "text-red-600",
    iconBg: "bg-red-100",
    trend: "down" as const,
    delay: 0.3,
  },
];

export default function StatsGrid() {
  return (
    <section className="grid gap-7 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatsCard
          key={stat.title}
          {...stat}
        />
      ))}
    </section>
  );
}