import { notFound } from "next/navigation";

import MainLayout from "@/components/layout/MainLayout";

import DoctorHero from "@/components/doctor/DoctorHero";
import DoctorStats from "@/components/doctor/DoctorStats";
import DoctorProfileCard from "@/components/doctor/DoctorProfileCard";
import Qualifications from "@/components/doctor/Qualifications";
import DoctorSchedule from "@/components/doctor/DoctorSchedule";
import PatientReviews from "@/components/doctor/PatientReviews";
import DoctorSidebar from "@/components/doctor/DoctorSidebar";

import { doctors } from "@/data/doctors";
import { reviews } from "@/data/reviews";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function DoctorProfilePage({
  params,
}: PageProps) {
  const { id } = await params;

  // Find doctor by slug
  const doctor = doctors.find((d) => d.id === id);

  if (!doctor) {
    notFound();
  }

  // Get reviews for the current doctor
  const doctorReviews = reviews.filter(
    (review) => review.doctorId === doctor.id
  );
console.log("Doctor ID:", doctor.id);

console.log(
  "Doctor Reviews:",
  doctorReviews
);

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Hero */}
        <DoctorHero doctor={doctor} />

        {/* Stats */}
        <DoctorStats doctor={doctor} />

        {/* Main Content */}
        <div className="grid gap-8 xl:grid-cols-3">
          {/* Left Content */}
          <div className="space-y-8 xl:col-span-2">
            <DoctorProfileCard doctor={doctor} />

            <Qualifications doctor={doctor} />

            <DoctorSchedule doctor={doctor} />

            <PatientReviews reviews={doctorReviews} />
          </div>

          {/* Right Sidebar */}
          <aside className="xl:self-start">
            <DoctorSidebar doctor={doctor} />
          </aside>
        </div>
      </div>
    </MainLayout>
  );
}