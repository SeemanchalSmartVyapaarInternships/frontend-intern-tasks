"use client";

import { useFormContext } from "react-hook-form";
import type { FullFormData } from "@/lib/validation/schemas";

const inputClass = (hasError: boolean) =>
  `w-full rounded-lg border bg-slate-800/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-200 focus:ring-2 ${
    hasError
      ? "border-red-500/70 focus:ring-red-500/30"
      : "border-slate-700 focus:border-violet-500 focus:ring-violet-500/25"
  }`;

function ErrorMsg({ msg }: { msg: string }) {
  return (
    <p className="flex items-center gap-1.5 text-xs text-red-400">
      <svg className="h-3.5 w-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
      </svg>
      {msg}
    </p>
  );
}

export default function ContactInfoStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<FullFormData>();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Email */}
        <div className="space-y-1.5 sm:col-span-2">
          <label htmlFor="email" className="block text-sm font-medium text-slate-300">
            Email Address <span className="text-violet-400">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="ayush@example.com"
            {...register("email")}
            className={inputClass(!!errors.email)}
          />
          {errors.email && <ErrorMsg msg={errors.email.message!} />}
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label htmlFor="phone" className="block text-sm font-medium text-slate-300">
            Phone Number <span className="text-violet-400">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+91 98765 43210"
            {...register("phone")}
            className={inputClass(!!errors.phone)}
          />
          {errors.phone && <ErrorMsg msg={errors.phone.message!} />}
        </div>

        {/* PIN Code */}
        <div className="space-y-1.5">
          <label htmlFor="pinCode" className="block text-sm font-medium text-slate-300">
            PIN / ZIP Code <span className="text-violet-400">*</span>
          </label>
          <input
            id="pinCode"
            type="text"
            placeholder="700107"
            {...register("pinCode")}
            className={inputClass(!!errors.pinCode)}
          />
          {errors.pinCode && <ErrorMsg msg={errors.pinCode.message!} />}
        </div>

        {/* Address */}
        <div className="space-y-1.5 sm:col-span-2">
          <label htmlFor="address" className="block text-sm font-medium text-slate-300">
            Street Address <span className="text-violet-400">*</span>
          </label>
          <input
            id="address"
            type="text"
            placeholder="123, Park Street"
            {...register("address")}
            className={inputClass(!!errors.address)}
          />
          {errors.address && <ErrorMsg msg={errors.address.message!} />}
        </div>

        {/* City */}
        <div className="space-y-1.5 sm:col-span-2">
          <label htmlFor="city" className="block text-sm font-medium text-slate-300">
            City <span className="text-violet-400">*</span>
          </label>
          <input
            id="city"
            type="text"
            placeholder="Kolkata"
            {...register("city")}
            className={inputClass(!!errors.city)}
          />
          {errors.city && <ErrorMsg msg={errors.city.message!} />}
        </div>
      </div>
    </div>
  );
}
