"use client";

import { useFormContext } from "react-hook-form";
import type { FullFormData } from "@/lib/validation/schemas";

const genderOptions = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "non-binary", label: "Non-binary" },
  { value: "prefer-not-to-say", label: "Prefer not to say" },
];

export default function PersonalDetailsStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<FullFormData>();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* First Name */}
        <div className="space-y-1.5">
          <label htmlFor="firstName" className="block text-sm font-medium text-slate-300">
            First Name <span className="text-violet-400">*</span>
          </label>
          <input
            id="firstName"
            type="text"
            placeholder="Ayush"
            {...register("firstName")}
            className={`w-full rounded-lg border bg-slate-800/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-200 focus:ring-2 ${
              errors.firstName
                ? "border-red-500/70 focus:ring-red-500/30"
                : "border-slate-700 focus:border-violet-500 focus:ring-violet-500/25"
            }`}
          />
          {errors.firstName && (
            <p className="flex items-center gap-1.5 text-xs text-red-400">
              <svg className="h-3.5 w-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.firstName.message}
            </p>
          )}
        </div>

        {/* Last Name */}
        <div className="space-y-1.5">
          <label htmlFor="lastName" className="block text-sm font-medium text-slate-300">
            Last Name <span className="text-violet-400">*</span>
          </label>
          <input
            id="lastName"
            type="text"
            placeholder="Kumar"
            {...register("lastName")}
            className={`w-full rounded-lg border bg-slate-800/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-200 focus:ring-2 ${
              errors.lastName
                ? "border-red-500/70 focus:ring-red-500/30"
                : "border-slate-700 focus:border-violet-500 focus:ring-violet-500/25"
            }`}
          />
          {errors.lastName && (
            <p className="flex items-center gap-1.5 text-xs text-red-400">
              <svg className="h-3.5 w-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.lastName.message}
            </p>
          )}
        </div>

        {/* Date of Birth */}
        <div className="space-y-1.5">
          <label htmlFor="dateOfBirth" className="block text-sm font-medium text-slate-300">
            Date of Birth <span className="text-violet-400">*</span>
          </label>
          <input
            id="dateOfBirth"
            type="date"
            {...register("dateOfBirth")}
            className={`w-full rounded-lg border bg-slate-800/60 px-4 py-3 text-sm text-white outline-none transition-all duration-200 focus:ring-2 [color-scheme:dark] ${
              errors.dateOfBirth
                ? "border-red-500/70 focus:ring-red-500/30"
                : "border-slate-700 focus:border-violet-500 focus:ring-violet-500/25"
            }`}
          />
          {errors.dateOfBirth && (
            <p className="flex items-center gap-1.5 text-xs text-red-400">
              <svg className="h-3.5 w-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.dateOfBirth.message}
            </p>
          )}
        </div>

        {/* Gender */}
        <div className="space-y-1.5">
          <label htmlFor="gender" className="block text-sm font-medium text-slate-300">
            Gender <span className="text-violet-400">*</span>
          </label>
          <select
            id="gender"
            {...register("gender")}
            className={`w-full rounded-lg border bg-slate-800/60 px-4 py-3 text-sm outline-none transition-all duration-200 focus:ring-2 ${
              errors.gender
                ? "border-red-500/70 focus:ring-red-500/30 text-white"
                : "border-slate-700 focus:border-violet-500 focus:ring-violet-500/25 text-white"
            }`}
          >
            <option value="" disabled className="text-slate-500 bg-slate-900">
              Select gender
            </option>
            {genderOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-slate-900 text-white">
                {opt.label}
              </option>
            ))}
          </select>
          {errors.gender && (
            <p className="flex items-center gap-1.5 text-xs text-red-400">
              <svg className="h-3.5 w-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.gender.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
