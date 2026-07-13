"use client";

import Card from "@/components/ui/Card";
import FadeIn from "@/components/ui/Fadein";

import {
  Bell,
  CalendarDays,
  FileText,
  TriangleAlert,
  CheckCircle2,
} from "lucide-react";

import { notifications } from "@/data/dashboard";

const notificationIcons = [
  {
    icon: CalendarDays,
    bg: "bg-blue-100",
    color: "text-blue-600",
  },
  {
    icon: FileText,
    bg: "bg-emerald-100",
    color: "text-emerald-600",
  },
  {
    icon: TriangleAlert,
    bg: "bg-red-100",
    color: "text-red-600",
  },
  {
    icon: CheckCircle2,
    bg: "bg-amber-100",
    color: "text-amber-600",
  },
];

export default function Notifications() {
  return (
    <FadeIn delay={0.3}>
      <Card hover>
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell
              className="text-blue-600"
              size={20}
            />

            <h2 className="text-xl font-semibold">
              Notifications
            </h2>
          </div>

          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            {notifications.length} New
          </span>
        </div>

        <div className="space-y-4">
          {notifications.map((notification, index) => {
            const item =
              notificationIcons[
                index % notificationIcons.length
              ];

            const Icon = item.icon;

            return (
              <div
                key={notification.id}
                className="group flex items-start gap-4 rounded-2xl border border-slate-100 bg-white/60 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:bg-white hover:shadow-md"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.bg}`}
                >
                  <Icon
                    size={20}
                    className={item.color}
                  />
                </div>

                <div className="flex-1">
                  <p className="font-semibold text-slate-800">
                    {notification.title}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    {notification.time}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </FadeIn>
  );
}