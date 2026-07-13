"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  Video,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import { Doctor } from "@/data/doctors";
import { schedules } from "@/data/schedules";

interface DoctorScheduleProps {
  doctor: Doctor;
}

export default function DoctorSchedule({
  doctor,
}: DoctorScheduleProps) {
  const schedule = schedules.find(
    (item) => item.doctorId === doctor.id
  );

  if (!schedule) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className="rounded-3xl border border-emerald-100 bg-white p-8 shadow-sm"
    >
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Consultation Schedule
        </h2>

        <p className="mt-2 text-slate-500">
          Weekly availability and consultation timings.
        </p>
      </div>

      {/* Summary */}
      <div className="mb-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-emerald-50 p-5">
          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-xl bg-white p-3 shadow-sm">
              <Clock3
                size={20}
                className="text-emerald-600"
              />
            </div>

            <h3 className="font-semibold text-slate-800">
              Working Hours
            </h3>
          </div>

          <p className="font-medium text-slate-700">
            {schedule.workingHours}
          </p>
        </div>

        <div className="rounded-2xl bg-cyan-50 p-5">
          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-xl bg-white p-3 shadow-sm">
              <Video
                size={20}
                className="text-cyan-600"
              />
            </div>

            <h3 className="font-semibold text-slate-800">
              Consultation
            </h3>
          </div>

          <p className="font-medium text-slate-700">
            {schedule.consultationType}
          </p>
        </div>

        <div className="rounded-2xl bg-amber-50 p-5">
          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-xl bg-white p-3 shadow-sm">
              <CalendarDays
                size={20}
                className="text-amber-600"
              />
            </div>

            <h3 className="font-semibold text-slate-800">
              Weekly Off
            </h3>
          </div>

          <p className="font-medium text-slate-700">
            {schedule.weeklyOff}
          </p>
        </div>
      </div>

      {/* Weekly Schedule */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">
          Weekly Availability
        </h3>

        {schedule.availability.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center">
            <p className="text-slate-500">
              Schedule will be updated soon.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {schedule.availability.map((day) => (
              <div
                key={day.day}
                className="rounded-2xl border border-slate-200 p-5 transition-all duration-300 hover:border-emerald-200 hover:shadow-md"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  {/* Day */}
                  <div className="min-w-[140px]">
                    <div className="flex items-center gap-2">
                      {day.available ? (
                        <CheckCircle2
                          size={18}
                          className="text-emerald-500"
                        />
                      ) : (
                        <XCircle
                          size={18}
                          className="text-red-500"
                        />
                      )}

                      <h4 className="font-semibold text-slate-800">
                        {day.day}
                      </h4>
                    </div>

                    <p
                      className={`mt-2 text-sm font-medium ${
                        day.available
                          ? "text-emerald-600"
                          : "text-red-500"
                      }`}
                    >
                      {day.available
                        ? "Available"
                        : "Unavailable"}
                    </p>
                  </div>

                  {/* Slots */}
                  <div className="flex flex-wrap gap-3">
                    {day.available ? (
                      day.slots.map((slot) => (
                        <span
                          key={slot}
                          className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700"
                        >
                          {slot}
                        </span>
                      ))
                    ) : (
                      <span className="rounded-full bg-red-50 px-4 py-2 text-sm font-medium text-red-600">
                        Holiday
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
}