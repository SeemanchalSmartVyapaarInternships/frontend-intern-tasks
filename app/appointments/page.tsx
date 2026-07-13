import MainLayout from "@/components/layout/MainLayout";

import AppointmentHero from "@/components/appointments/AppointmentHero";
import AppointmentForm from "@/components/appointments/AppointmentForm";
import DoctorGrid from "@/components/appointments/DoctorGrid";
import CalendarCard from "@/components/appointments/CalendarCard";
import TimeSlotPicker from "@/components/appointments/TimeSlotPicker";
import AppointmentSummary from "@/components/appointments/AppointmentSummary";

export default function AppointmentsPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Hero */}
        <AppointmentHero />

        {/* Main Content */}
        <div className="grid gap-8 xl:grid-cols-3">
          {/* Left Section */}
          <div className="space-y-8 xl:col-span-2">
            <AppointmentForm />

            <div className="grid gap-8 lg:grid-cols-2">
              <CalendarCard />
              <TimeSlotPicker />
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-8 xl:sticky xl:top-28 xl:self-start">
            <DoctorGrid />

            <AppointmentSummary />
          </aside>
        </div>
      </div>
    </MainLayout>
  );
}