"use client";

import { Bell, Search, UserCircle2, Sparkles } from "lucide-react";
import { FiMenu } from "react-icons/fi";

interface NavbarProps {
  onMenuClick: () => void;
}

export default function Navbar({
  onMenuClick,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/60 bg-white/70 px-8 backdrop-blur-xl shadow-sm">
      {/* Left */}
      <div className="flex items-center gap-5">
        <button
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-xl p-2 transition hover:bg-slate-100 md:hidden"
        >
          <FiMenu size={24} />
        </button>

        <div>
          <div className="flex items-center gap-2">
            <Sparkles
              size={18}
              className="text-blue-600"
            />

            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              MedcareX
            </span>
          </div>

          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            Healthcare Dashboard
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor patients, appointments and healthcare analytics.
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden lg:block">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search patients, doctors..."
            className="w-80 rounded-2xl border border-white/70 bg-white/70 py-3 pl-11 pr-4 text-sm shadow-sm backdrop-blur-md outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          />
        </div>

        {/* Notification */}
        <button
          aria-label="Notifications"
          className="relative rounded-2xl border border-white/70 bg-white/70 p-3 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
        >
          <Bell
            size={20}
            className="text-slate-700"
          />

          <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        {/* Profile */}
        <button className="flex items-center gap-3 rounded-2xl border border-white/70 bg-white/70 px-3 py-2 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
            <UserCircle2 size={24} />
          </div>

          <div className="hidden text-left xl:block">
            <p className="text-xs text-slate-500">
              Good Morning
            </p>

            <h3 className="text-sm font-semibold text-slate-800">
              Healthcare Admin
            </h3>
          </div>
        </button>
      </div>
    </header>
  );
}