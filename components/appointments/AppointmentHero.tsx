"use client";

import {
  CalendarPlus,
  ArrowRight,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/Fadein";

const stats = [
  {
    value: "120+",
    label: "Doctors",
  },
  {
    value: "24/7",
    label: "Support",
  },
  {
    value: "98%",
    label: "Success Rate",
  },
  {
    value: "15 min",
    label: "Avg. Wait",
  },
];

export default function AppointmentHero() {
  return (
    <FadeIn>
      <Card
        padding="lg"
        className="overflow-hidden border-0 bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 text-white shadow-[0_20px_60px_rgba(37,99,235,0.30)]"
      >
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          {/* Left */}
          <div className="max-w-2xl">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
              <CalendarPlus size={30} />
            </div>

            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              Book an Appointment
            </h1>

            <p className="mt-5 text-lg leading-8 text-blue-100">
              Schedule appointments with experienced specialists,
              choose your preferred time, and manage your healthcare
              seamlessly from one place.
            </p>
          </div>

          {/* Right */}
          <div className="flex flex-col items-start gap-6 lg:items-end">
            <Button
              variant="secondary"
              size="lg"
              className="bg-white text-blue-700 shadow-lg hover:bg-slate-100"
            >
              Find Doctors

              <ArrowRight
                size={18}
                className="ml-2"
              />
            </Button>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-white/10 px-6 py-5 backdrop-blur-md transition-all duration-300 hover:bg-white/15"
                >
                  <h3 className="text-3xl font-bold">
                    {item.value}
                  </h3>

                  <p className="mt-1 text-sm text-blue-100">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </FadeIn>
  );
}