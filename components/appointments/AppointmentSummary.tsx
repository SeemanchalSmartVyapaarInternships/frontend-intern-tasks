"use client";

import {
  CalendarCheck,
  UserRound,
  Stethoscope,
  CalendarDays,
  Clock3,
  IndianRupee,
  CheckCircle2,
  ShieldCheck,
  Video,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import FadeIn from "@/components/ui/Fadein";

export default function AppointmentSummary() {
  return (
    <FadeIn delay={0.5}>
      <Card hover>
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CalendarCheck
              size={20}
              className="text-blue-600"
            />

            <h2 className="text-xl font-semibold">
              Appointment Summary
            </h2>
          </div>

          <Badge color="yellow">
            Pending
          </Badge>
        </div>

        {/* Details */}
        <div className="space-y-4">
          {[
            {
              icon: UserRound,
              label: "Patient",
              value: "John Anderson",
            },
            {
              icon: Stethoscope,
              label: "Department",
              value: "Cardiology",
            },
            {
              icon: UserRound,
              label: "Doctor",
              value: "Dr Sarah Johnson",
            },
            {
              icon: CalendarDays,
              label: "Date",
              value: "18 July 2026",
            },
            {
              icon: Clock3,
              label: "Time",
              value: "10:00 AM",
            },
            {
              icon: Video,
              label: "Consultation",
              value: "In-Person",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-none"
              >
                <div className="flex items-center gap-2 text-slate-500">
                  <Icon size={16} />

                  <span>{item.label}</span>
                </div>

                <span className="font-semibold text-slate-900">
                  {item.value}
                </span>
              </div>
            );
          })}
        </div>

        {/* Cost */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-blue-50 to-cyan-50 p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-slate-600">
              <IndianRupee size={18} />

              Estimated Cost
            </span>

            <span className="text-3xl font-bold text-blue-700">
              ₹800
            </span>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Includes doctor's consultation fee.
          </p>
        </div>

        {/* Secure Booking */}
        <div className="mt-6 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <ShieldCheck
            className="text-emerald-600"
            size={22}
          />

          <div>
            <h3 className="text-sm font-semibold text-emerald-700">
              Secure Booking
            </h3>

            <p className="text-xs text-slate-500">
              Your appointment details are protected and encrypted.
            </p>
          </div>
        </div>

        {/* Button */}
        <Button
          fullWidth
          size="lg"
          className="mt-6 bg-gradient-to-r from-blue-600 to-cyan-500 shadow-lg hover:from-blue-700 hover:to-cyan-600"
        >
          <CheckCircle2
            size={18}
            className="mr-2"
          />

          Confirm Appointment
        </Button>

        <p className="mt-4 text-center text-xs text-slate-400">
          You can reschedule or cancel your appointment anytime.
        </p>
      </Card>
    </FadeIn>
  );
}