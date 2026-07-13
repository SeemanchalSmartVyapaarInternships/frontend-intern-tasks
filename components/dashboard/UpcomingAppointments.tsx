"use client";

import {
  CalendarDays,
  Clock3,
  UserCircle2,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import FadeIn from "@/components/ui/Fadein";

import { appointments } from "@/data/dashboard";

export default function UpcomingAppointments() {
  return (
    <FadeIn delay={0.2}>
      <Card hover>
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CalendarDays
              size={20}
              className="text-blue-600"
            />

            <h2 className="text-xl font-semibold text-slate-900">
              Upcoming Appointments
            </h2>
          </div>

          <Badge color="blue">
            {appointments.length} Today
          </Badge>
        </div>

        <div className="space-y-4">
          {appointments.map((appointment, index) => (
            <FadeIn
              key={appointment.id}
              delay={0.3 + index * 0.1}
            >
              <div className="group flex items-center justify-between rounded-2xl border border-slate-100 bg-white/60 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:bg-white hover:shadow-md">
                {/* Left */}
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                    <UserCircle2
                      size={26}
                      className="text-blue-600"
                    />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {appointment.patient}
                    </h3>

                    <p className="text-sm text-slate-500">
                      {appointment.doctor}
                    </p>
                  </div>
                </div>

                {/* Right */}
                <div className="text-right">
                  <div className="mb-2 flex items-center justify-end gap-1 text-sm font-medium text-slate-700">
                    <Clock3 size={15} />

                    {appointment.time}
                  </div>

                  <Badge
                    color={
                      appointment.status === "Confirmed"
                        ? "green"
                        : appointment.status === "Pending"
                        ? "yellow"
                        : "blue"
                    }
                  >
                    {appointment.status}
                  </Badge>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Card>
    </FadeIn>
  );
}