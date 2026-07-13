"use client";

import {
  User,
  Mail,
  Phone,
  Stethoscope,
  CalendarDays,
  FileText,
  ArrowRight,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/Fadein";

import {
  doctors,
  departments,
} from "@/data/appointments";

const inputStyle =
  "w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 outline-none transition-all duration-300 hover:border-blue-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

export default function AppointmentForm() {
  return (
    <FadeIn delay={0.1}>
      <Card hover>
        {/* Header */}
        <div className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Appointment Details
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Fill in your information to schedule an appointment.
              </p>
            </div>

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              Step 1 of 3
            </span>
          </div>

          {/* Progress */}
          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
          </div>
        </div>

        <form className="space-y-6">
          {/* Patient Information */}
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <User size={16} />
                Patient Name
              </label>

              <input
                type="text"
                placeholder="John Anderson"
                className={inputStyle}
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <Phone size={16} />
                Phone Number
              </label>

              <input
                type="tel"
                placeholder="+91 9876543210"
                className={inputStyle}
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <Mail size={16} />
                Email Address
              </label>

              <input
                type="email"
                placeholder="john@email.com"
                className={inputStyle}
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <CalendarDays size={16} />
                Appointment Date
              </label>

              <input
                type="date"
                className={inputStyle}
              />
            </div>
          </div>

          {/* Appointment Details */}
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <Stethoscope size={16} />
                Department
              </label>

              <select className={inputStyle}>
                <option>Select Department</option>

                {departments.map((department) => (
                  <option
                    key={department}
                    value={department}
                  >
                    {department}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <User size={16} />
                Doctor
              </label>

              <select className={inputStyle}>
                <option>Select Doctor</option>

                {doctors.map((doctor) => (
                  <option
                    key={doctor.id}
                    value={doctor.name}
                  >
                    {doctor.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
              <FileText size={16} />
              Additional Notes
            </label>

            <textarea
              rows={5}
              placeholder="Describe your symptoms or additional information..."
              className={`${inputStyle} resize-none`}
            />
          </div>

          {/* Button */}
          <Button
            fullWidth
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-cyan-500 shadow-lg hover:from-blue-700 hover:to-cyan-600"
          >
            Schedule Appointment

            <ArrowRight
              size={18}
              className="ml-2"
            />
          </Button>
        </form>
      </Card>
    </FadeIn>
  );
}