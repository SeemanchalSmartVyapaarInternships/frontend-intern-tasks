"use client";

import { ArrowRight, HeartPulse } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import FadeIn from "@/components/ui/Fadein";

export default function WelcomeBanner() {
  return (
    <FadeIn>
      <Card
        padding="lg"
        className="overflow-hidden border-0 bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 text-white shadow-[0_25px_70px_rgba(37,99,235,0.28)]"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Left Section */}
          <div className="max-w-2xl">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
              <HeartPulse size={28} />
            </div>

            <h2 className="text-3xl font-bold leading-tight md:text-4xl">
              Welcome to MedcareX
            </h2>

            <p className="mt-4 text-base leading-7 text-blue-100 md:text-lg">
              Manage patients, appointments, doctors, and healthcare analytics
              from one unified dashboard designed for modern hospitals and
              clinics.
            </p>
          </div>

          {/* Right Section */}
          <div className="flex flex-col items-start gap-5 lg:items-end">
            <Button
              variant="secondary"
              size="lg"
              className="bg-white text-blue-700 shadow-md transition-all duration-300 hover:scale-105 hover:bg-slate-100"
            >
              Book Appointment
              <ArrowRight
                className="ml-2"
                size={18}
              />
            </Button>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/10 px-5 py-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 hover:shadow-lg">
                <p className="text-2xl font-bold">1,248</p>
                <p className="mt-1 text-sm text-blue-100">
                  Active Patients
                </p>
              </div>

              <div className="rounded-2xl bg-white/10 px-5 py-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 hover:shadow-lg">
                <p className="text-2xl font-bold">86</p>
                <p className="mt-1 text-sm text-blue-100">
                  Doctors Available
                </p>
              </div>

              <div className="rounded-2xl bg-white/10 px-5 py-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 hover:shadow-lg">
                <p className="text-2xl font-bold">24/7</p>
                <p className="mt-1 text-sm text-blue-100">
                  Emergency Support
                </p>
              </div>

              <div className="rounded-2xl bg-white/10 px-5 py-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 hover:shadow-lg">
                <p className="text-2xl font-bold">98%</p>
                <p className="mt-1 text-sm text-blue-100">
                  Patient Satisfaction
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </FadeIn>
  );
}