"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  UserRound,
  BarChart3,
  HeartPulse,
} from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  {
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Appointments",
    href: "/appointments",
    icon: CalendarDays,
  },
  {
    title: "Doctors",
    href: "/doctor",
    icon: UserRound,
  },
  {
    title: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },
];

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

export default function Sidebar({
  open = true,
  onClose,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 z-40 flex h-screen w-80 flex-col",
          "border-r border-white/60",
          "bg-white/75 backdrop-blur-xl",
          "shadow-[0_20px_60px_rgba(59,130,246,0.10)]",
          "transition-transform duration-300 ease-in-out",
          open ? "translate-x-0" : "-translate-x-full",
          "md:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="border-b border-slate-200/70 px-7 py-7">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-500 text-white shadow-lg shadow-blue-500/30">
              <HeartPulse
                size={28}
                strokeWidth={2.5}
              />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                MedcareX
              </h1>

              <p className="text-sm text-slate-500">
                Healthcare Suite
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-3 p-5">
          {links.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => onClose?.()}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group flex items-center gap-4 rounded-2xl px-5 py-4 text-sm font-semibold transition-all duration-300",

                  active
                    ? "bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25"
                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-700 hover:translate-x-1"
                )}
              >
                <Icon
                  size={22}
                  className={cn(
                    "transition-all duration-300",
                    active
                      ? ""
                      : "group-hover:scale-110 group-hover:rotate-3"
                  )}
                />

                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-slate-200/70 p-6">
          <div className="rounded-2xl bg-gradient-to-r from-blue-50 to-cyan-50 p-4">
            <p className="text-sm font-semibold text-slate-800">
              Healthcare Management Platform
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Version 1.0.0
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}