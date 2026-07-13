"use client";

import {
  Phone,
  Mail,
  MapPin,
  Clock3,
  ShieldCheck,
  CalendarCheck,
  Star,
  Users,
  Video,
  CheckCircle2,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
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
  available: boolean;
}

interface DoctorSidebarProps {
  doctor: Doctor;
}

export default function DoctorSidebar({
  doctor,
}: DoctorSidebarProps) {
  return (
    <FadeIn delay={0.7}>
      <div className="sticky top-28 space-y-6">
        {/* Booking Card */}
        <Card hover>
          <div className="text-center">
            <div className="mb-5 inline-flex rounded-full bg-emerald-100 p-4">
              <CalendarCheck
                size={34}
                className="text-emerald-600"
              />
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              Book Appointment
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Consultation Fee
            </p>

            <h3 className="mt-1 text-4xl font-bold text-emerald-600">
              {doctor.consultation}
            </h3>

            <div
              className={`mt-6 flex items-center justify-center gap-2 rounded-full py-2 ${
                doctor.available
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-red-50 text-red-600"
              }`}
            >
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  doctor.available
                    ? "bg-emerald-500"
                    : "bg-red-500"
                }`}
              />

              <span className="text-sm font-semibold">
                {doctor.available
                  ? "Available Today"
                  : "Currently Unavailable"}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-slate-50 p-3">
                <Star
                  size={18}
                  className="mx-auto fill-yellow-400 text-yellow-400"
                />

                <p className="mt-2 text-lg font-semibold">
                  {doctor.rating}
                </p>

                <p className="text-xs text-slate-500">
                  Rating
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-3">
                <Users
                  size={18}
                  className="mx-auto text-blue-600"
                />

                <p className="mt-2 text-lg font-semibold">
                  {doctor.reviews}
                </p>

                <p className="text-xs text-slate-500">
                  Reviews
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-3">
                <ShieldCheck
                  size={18}
                  className="mx-auto text-emerald-600"
                />

                <p className="mt-2 text-lg font-semibold">
                  {doctor.patients}
                </p>

                <p className="text-xs text-slate-500">
                  Patients
                </p>
              </div>
            </div>

            <Button
              fullWidth
              className="mt-6 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600"
            >
              Book Appointment
            </Button>

            <Button
              variant="outline"
              fullWidth
              className="mt-3 flex items-center justify-center gap-2"
            >
              <Video size={18} />
              Video Consultation
            </Button>

            <div className="mt-6 space-y-3 rounded-2xl bg-slate-50 p-4 text-left">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <CheckCircle2
                  size={16}
                  className="text-emerald-500"
                />
                Instant Confirmation
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-600">
                <CheckCircle2
                  size={16}
                  className="text-emerald-500"
                />
                Secure Booking
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-600">
                <CheckCircle2
                  size={16}
                  className="text-emerald-500"
                />
                Verified Doctor
              </div>
            </div>
          </div>
        </Card>

        {/* Contact Information */}
        <Card hover>
          <h2 className="mb-6 text-xl font-bold text-slate-900">
            Contact Information
          </h2>

          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-emerald-100 p-3">
                <Phone
                  size={20}
                  className="text-emerald-600"
                />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Phone
                </p>

                <h3 className="font-semibold">
                  +91 98765 43210
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-emerald-100 p-3">
                <Mail
                  size={20}
                  className="text-emerald-600"
                />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Email
                </p>

                <h3 className="font-semibold break-all">
                  {doctor.id}@medcarex.com
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-emerald-100 p-3">
                <MapPin
                  size={20}
                  className="text-emerald-600"
                />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Hospital
                </p>

                <h3 className="font-semibold">
                  {doctor.hospital}
                </h3>

                <p className="text-sm text-slate-500">
                  {doctor.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-emerald-100 p-3">
                <Clock3
                  size={20}
                  className="text-emerald-600"
                />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Emergency Support
                </p>

                <h3 className="font-semibold">
                  24 × 7 Available
                </h3>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </FadeIn>
  );
}