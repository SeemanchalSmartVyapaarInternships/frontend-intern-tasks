"use client";

import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/Fadein";

const weekDays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

const dates = [
  "",
  "",
  "",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "20",
  "21",
  "22",
  "23",
  "24",
  "25",
  "26",
  "27",
  "28",
  "29",
  "30",
  "31",
];

const today = "16";
const selected = "18";

export default function CalendarCard() {
  return (
    <FadeIn delay={0.3}>
      <Card hover>
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CalendarDays
              size={20}
              className="text-blue-600"
            />

            <h2 className="text-xl font-semibold">
              Appointment Date
            </h2>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
            >
              <ChevronLeft size={16} />
            </Button>

            <Button
              variant="outline"
              size="sm"
            >
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>

        {/* Month */}
        <div className="mb-6 text-center">
          <h3 className="text-xl font-bold text-slate-900">
            July 2026
          </h3>

          <p className="text-sm text-slate-500">
            Select your preferred appointment date
          </p>
        </div>

        {/* Legend */}
        <div className="mb-5 flex justify-center gap-6 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full border-2 border-blue-500" />
            Today
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-blue-600" />
            Selected
          </div>
        </div>

        {/* Week Days */}
        <div className="mb-4 grid grid-cols-7 text-center text-sm font-semibold text-slate-500">
          {weekDays.map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>

        {/* Dates */}
        <div className="grid grid-cols-7 gap-2">
          {dates.map((date, index) => (
            <button
              key={index}
              disabled={date === ""}
              className={`
                flex aspect-square items-center justify-center rounded-xl text-sm font-medium
                transition-all duration-300

                ${
                  date === selected
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg scale-105"
                    : date === today
                    ? "border-2 border-blue-500 text-blue-700"
                    : date === ""
                    ? "pointer-events-none"
                    : "hover:bg-blue-50 hover:scale-105"
                }
              `}
            >
              {date}
            </button>
          ))}
        </div>

        {/* Selected Date */}
        <div className="mt-8 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-cyan-50 p-5">
          <p className="text-sm text-slate-500">
            Selected Appointment
          </p>

          <h3 className="mt-2 text-xl font-bold text-blue-700">
            Saturday, 18 July 2026
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Next available appointments start from 09:00 AM
          </p>
        </div>
      </Card>
    </FadeIn>
  );
}