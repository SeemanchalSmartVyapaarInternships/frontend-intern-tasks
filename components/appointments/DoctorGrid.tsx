"use client";

import FadeIn from "@/components/ui/Fadein";
import DoctorCard from "./DoctorCard";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

import { doctors } from "@/data/appointments";

export default function DoctorGrid() {
  return (
    <FadeIn delay={0.2}>
      <section className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-slate-900">
                Available Doctors
              </h2>

              <Badge color="blue">
                {doctors.length} Doctors
              </Badge>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Choose your preferred specialist and schedule an appointment.
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
          >
            View All
          </Button>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-blue-100 via-cyan-100 to-transparent" />

        {/* Doctors Grid */}
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
          {doctors.map((doctor, index) => (
            <FadeIn
              key={doctor.id}
              delay={0.3 + index * 0.08}
            >
              <DoctorCard {...doctor} />
            </FadeIn>
          ))}
        </div>
      </section>
    </FadeIn>
  );
}