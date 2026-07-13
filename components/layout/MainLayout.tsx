"use client";

import { ReactNode, useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({
  children,
}: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Ambient Background Glows */}

      {/* Blue Glow */}
      <div className="absolute -left-60 -top-60 h-[700px] w-[700px] rounded-full bg-blue-400/20 blur-[180px]" />

      {/* Cyan Glow */}
      <div className="absolute -right-56 top-10 h-[650px] w-[650px] rounded-full bg-cyan-300/20 blur-[180px]" />

      {/* Mint Glow */}
      <div className="absolute bottom-0 left-1/3 h-[550px] w-[550px] rounded-full bg-emerald-300/15 blur-[180px]" />

      {/* Center Glow */}
      <div className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300/10 blur-[150px]" />

      {/* Content */}
      <div className="relative z-10">
        <Sidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <div className="flex min-h-screen flex-col md:ml-80">
          <Navbar
            onMenuClick={() => setSidebarOpen(true)}
          />

          <main className="flex-1 overflow-y-auto">
            <div className="mx-auto w-full max-w-[1600px] p-6 md:p-8">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}