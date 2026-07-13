"use client";

import {
  BriefcaseMedical,
  Hospital,
  Users,
  IndianRupee,
  CalendarPlus,
  Award,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/Fadein";
import Badge from "@/components/ui/Badge";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  patients: string;
  rating: number;
  reviews: number;
  consultation: string;
  hospital: string;
  location: string;
}

interface DoctorProfileCardProps {
  doctor: Doctor;
}

export default function DoctorProfileCard({
  doctor,
}: DoctorProfileCardProps) {
  return (
    <FadeIn delay={0.2}>
      <Card hover>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">
            Doctor Profile
          </h2>

          <Badge color="green">
            Verified
          </Badge>
        </div>

        <div className="space-y-5">
          {/* Experience */}
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-100 p-3">
                <BriefcaseMedical
                  className="text-blue-600"
                  size={22}
                />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Experience
                </p>

                <h3 className="font-semibold">
                  {doctor.experience}
                </h3>
              </div>
            </div>

            <Award className="text-amber-500" />
          </div>

          {/* Hospital */}
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-100 p-3">
                <Hospital
                  className="text-emerald-600"
                  size={22}
                />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Hospital
                </p>

                <h3 className="font-semibold">
                  {doctor.hospital}
                </h3>
              </div>
            </div>
          </div>

          {/* Patients */}
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-cyan-100 p-3">
                <Users
                  className="text-cyan-600"
                  size={22}
                />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Patients Treated
                </p>

                <h3 className="font-semibold">
                  {doctor.patients}
                </h3>
              </div>
            </div>
          </div>

          {/* Consultation Fee */}
          <div className="rounded-2xl bg-gradient-to-r from-blue-50 to-cyan-50 p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-600">
                <IndianRupee size={20} />
                Consultation Fee
              </div>

              <span className="text-3xl font-bold text-blue-700">
                {doctor.consultation}
              </span>
            </div>
          </div>

          <Button
            fullWidth
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-cyan-500 shadow-lg hover:from-blue-700 hover:to-cyan-600"
          >
            <CalendarPlus
              size={18}
              className="mr-2"
            />

            Book Appointment
          </Button>
        </div>
      </Card>
    </FadeIn>
  );
}