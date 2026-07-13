"use client";

import { Clock3 } from "lucide-react";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import FadeIn from "@/components/ui/Fadein";

import { timeSlots } from "@/data/appointments";

const selectedSlot = "10:00 AM";

export default function TimeSlotPicker() {
  return (
    <FadeIn delay={0.4}>
      <Card hover>
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Clock3
                size={20}
                className="text-blue-600"
              />

              <h2 className="text-xl font-semibold">
                Available Time Slots
              </h2>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Select your preferred appointment time.
            </p>
          </div>

          <Badge color="blue">
            {timeSlots.length} Slots
          </Badge>
        </div>

        {/* Legend */}
        <div className="mb-5 flex items-center gap-2 text-sm text-slate-500">
          <span className="h-3 w-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />

          Selected Time
        </div>

        {/* Time Slots */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {timeSlots.map((slot) => {
            const selected = slot === selectedSlot;

            return (
              <button
                key={slot}
                className={`
                  rounded-2xl border px-4 py-3 text-sm font-semibold
                  transition-all duration-300

                  ${
                    selected
                      ? "scale-105 border-transparent bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg"
                      : "border-slate-200 bg-white/80 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50 hover:shadow-md"
                  }
                `}
              >
                {slot}
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-8 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-cyan-50 p-5">
          <p className="text-sm text-slate-500">
            Selected Appointment Time
          </p>

          <h3 className="mt-2 text-xl font-bold text-blue-700">
            {selectedSlot}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Your doctor will be available at this time.
          </p>
        </div>
      </Card>
    </FadeIn>
  );
}