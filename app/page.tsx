import MainLayout from "@/components/layout/MainLayout";
import WelcomeBanner from "@/components/dashboard/WelcomeBanner";
import StatsGrid from "@/components/dashboard/StatsGrid";
import UpcomingAppointments from "@/components/dashboard/UpcomingAppointments";
import Notifications from "@/components/dashboard/Notifications";
import HealthSummary from "@/components/dashboard/HealthSummary";
import ReportsPreview from "@/components/dashboard/ReportsPreview";
import ActivityTimeline from "@/components/dashboard/ActivityTimeline";

export default function HomePage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <WelcomeBanner />

        <StatsGrid />

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <UpcomingAppointments />
          </div>

          <Notifications />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <HealthSummary />

          <ReportsPreview />
        </div>

        <ActivityTimeline />
      </div>
    </MainLayout>
  );
}