import MainLayout from "@/components/layout/MainLayout";
import AnalyticsHero from "@/components/analytics/AnalyticsHero";
import StatCard from "@/components/analytics/StatCard";
import RevenueChart from "@/components/analytics/RevenueChart";
import AppointmentChart from "@/components/analytics/AppointmentChart";
import DepartmentStats from "@/components/analytics/DepartmentStats";
import RecentActivity from "@/components/analytics/RecentActivity";

import { kpiStats } from "@/data/analytics";

export default function AnalyticsPage() {
  return (
    <MainLayout>
      <div className="space-y-8">

        {/* ── Hero ─────────────────────────────────────────── */}
        <AnalyticsHero />

        {/* ── KPI Stat Cards ──────────────────────────────── */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {kpiStats.map((stat, index) => (
            <StatCard key={stat.id} stat={stat} index={index} />
          ))}
        </div>

        {/* ── Charts row ───────────────────────────────────── */}
        <div className="grid gap-8 xl:grid-cols-2">
          <RevenueChart />
          <AppointmentChart />
        </div>

        {/* ── Department Stats + Recent Activity ───────────── */}
        <div className="grid gap-8 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <DepartmentStats />
          </div>
          <RecentActivity />
        </div>

      </div>
    </MainLayout>
  );
}