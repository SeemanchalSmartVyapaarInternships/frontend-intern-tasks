"use client";

import {
  UserCircle2,
  Star,
  MapPin,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import FadeIn from "@/components/ui/Fadein";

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

interface DoctorHeroProps {
  doctor: Doctor;
}

export default function DoctorHero({
  doctor,
}: DoctorHeroProps) {
  return (
    <FadeIn>
      <Card
        padding="lg"
        className="border-0 bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 text-white"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
          {/* Avatar */}
          <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white/15 backdrop-blur-md">
            <UserCircle2 size={90} />
          </div>

          {/* Doctor Info */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold">
              {doctor.name}
            </h1>

            <p className="mt-2 text-lg text-blue-100">
              {doctor.specialty}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Badge color="green">
                Available Today
              </Badge>

              <div className="flex items-center gap-1 text-white">
                <Star
                  size={18}
                  className="fill-yellow-400 text-yellow-400"
                />

                <span className="font-medium">
                  {doctor.rating}
                </span>

                <span className="text-blue-100">
                  ({doctor.reviews} Reviews)
                </span>
              </div>

              <div className="flex items-center gap-1 text-white">
                <MapPin size={18} />

                <span>{doctor.location}</span>
              </div>
            </div>

            {/* Additional Information */}
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-blue-100">
              <div>
                <span className="font-semibold text-white">
                  Experience:
                </span>{" "}
                {doctor.experience}
              </div>

              <div>
                <span className="font-semibold text-white">
                  Hospital:
                </span>{" "}
                {doctor.hospital}
              </div>

              <div>
                <span className="font-semibold text-white">
                  Patients:
                </span>{" "}
                {doctor.patients}
              </div>
            </div>
          </div>
        </div>
      </Card>
    </FadeIn>
  );
}