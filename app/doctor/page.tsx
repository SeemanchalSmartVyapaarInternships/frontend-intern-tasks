import MainLayout from "@/components/layout/MainLayout";

import DoctorGrid from "@/components/appointments/DoctorGrid";

export default function DoctorsPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <DoctorGrid />
      </div>
    </MainLayout>
  );
}