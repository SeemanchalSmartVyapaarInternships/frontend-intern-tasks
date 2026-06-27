'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { PhoneCall, MapPin, Building, Navigation, Sparkles, Check, AlertCircle } from 'lucide-react';

export default function ContactInfo() {
  const { register, watch, setValue, formState: { errors, touchedFields } } = useFormContext();

  const getFieldState = (fieldName) => {
    const hasError = !!errors[fieldName];
    const isTouched = !!touchedFields[fieldName];
    const value = watch(fieldName);
    const isValid = isTouched && !hasError && value && value.trim() !== '';
    return { hasError, isValid };
  };

  const phoneState = getFieldState('phone');
  const addressState = getFieldState('address');
  const cityState = getFieldState('city');
  const zipState = getFieldState('zipCode');

  // Smart Phone Formatter on typing
  const handlePhoneChange = (e) => {
    const value = e.target.value;
    const isPlus = value.startsWith('+');
    const digits = value.replace(/\D/g, '');
    
    let formatted = '';
    if (isPlus) {
      // Keep leading plus and restrict total digits for international
      formatted = '+' + digits.slice(0, 15);
    } else {
      if (digits.length === 0) {
        formatted = '';
      } else if (digits.length <= 3) {
        formatted = digits;
      } else if (digits.length <= 6) {
        formatted = `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
      } else {
        formatted = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
      }
    }
    setValue('phone', formatted, { shouldValidate: true });
  };

  return (
    <div className="space-y-6">
      <div className="text-center md:text-left mb-6">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 flex items-center gap-2 justify-center md:justify-start">
          <Sparkles className="w-5 h-5 text-purple-400" />
          Contact Information
        </h2>
        <p className="text-sm text-zinc-400 mt-1">Provide your contact details so we can reach you.</p>
      </div>

      <div className="space-y-5">
        {/* Phone Number */}
        <div>
          <label className="block text-sm font-semibold text-zinc-300 mb-2">Phone Number</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
              <PhoneCall className="w-5 h-5" />
            </div>
            <input
              type="tel"
              placeholder="(555) 000-0000"
              {...register('phone', {
                onChange: handlePhoneChange
              })}
              className={`w-full pl-11 pr-11 py-3 bg-[#05050f]/60 border rounded-xl text-white placeholder-zinc-500 focus:outline-none transition-all duration-300 ${
                phoneState.hasError
                  ? 'border-red-500/50 bg-red-500/[0.01] focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                  : phoneState.isValid
                  ? 'border-emerald-500/50 bg-emerald-500/[0.01] focus:border-emerald-500 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                  : 'border-white/10 hover:bg-white/[0.04] focus:border-purple-500/50 focus:bg-white/[0.06] focus:shadow-[0_0_15px_rgba(168,85,247,0.15)]'
              }`}
            />
            {phoneState.isValid && (
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-emerald-400">
                <Check className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
              </div>
            )}
            {phoneState.hasError && (
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-red-400">
                <AlertCircle className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
              </div>
            )}
          </div>
          {errors.phone && (
            <p className="mt-1.5 text-xs font-medium text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" /> {errors.phone.message}
            </p>
          )}
        </div>

        {/* Street Address */}
        <div>
          <label className="block text-sm font-semibold text-zinc-300 mb-2">Street Address</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
              <MapPin className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder="123 Main St, Apt 4B"
              {...register('address')}
              className={`w-full pl-11 pr-11 py-3 bg-[#05050f]/60 border rounded-xl text-white placeholder-zinc-500 focus:outline-none transition-all duration-300 ${
                addressState.hasError
                  ? 'border-red-500/50 bg-red-500/[0.01] focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                  : addressState.isValid
                  ? 'border-emerald-500/50 bg-emerald-500/[0.01] focus:border-emerald-500 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                  : 'border-white/10 hover:bg-white/[0.04] focus:border-purple-500/50 focus:bg-white/[0.06] focus:shadow-[0_0_15px_rgba(168,85,247,0.15)]'
              }`}
            />
            {addressState.isValid && (
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-emerald-400">
                <Check className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
              </div>
            )}
            {addressState.hasError && (
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-red-400">
                <AlertCircle className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
              </div>
            )}
          </div>
          {errors.address && (
            <p className="mt-1.5 text-xs font-medium text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" /> {errors.address.message}
            </p>
          )}
        </div>

        {/* City and ZIP Code Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* City */}
          <div>
            <label className="block text-sm font-semibold text-zinc-300 mb-2">City</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                <Building className="w-5 h-5" />
              </div>
              <input
                type="text"
                placeholder="New York"
                {...register('city')}
                className={`w-full pl-11 pr-11 py-3 bg-[#05050f]/60 border rounded-xl text-white placeholder-zinc-500 focus:outline-none transition-all duration-300 ${
                  cityState.hasError
                    ? 'border-red-500/50 bg-red-500/[0.01] focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                    : cityState.isValid
                    ? 'border-emerald-500/50 bg-emerald-500/[0.01] focus:border-emerald-500 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                    : 'border-white/10 hover:bg-white/[0.04] focus:border-purple-500/50 focus:bg-white/[0.06] focus:shadow-[0_0_15px_rgba(168,85,247,0.15)]'
                }`}
              />
              {cityState.isValid && (
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-emerald-400">
                  <Check className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
                </div>
              )}
              {cityState.hasError && (
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-red-400">
                  <AlertCircle className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
                </div>
              )}
            </div>
            {errors.city && (
              <p className="mt-1.5 text-xs font-medium text-red-400 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" /> {errors.city.message}
              </p>
            )}
          </div>

          {/* ZIP Code */}
          <div>
            <label className="block text-sm font-semibold text-zinc-300 mb-2">ZIP / Postal Code</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                <Navigation className="w-5 h-5" />
              </div>
              <input
                type="text"
                placeholder="10001"
                {...register('zipCode')}
                className={`w-full pl-11 pr-11 py-3 bg-[#05050f]/60 border rounded-xl text-white placeholder-zinc-500 focus:outline-none transition-all duration-300 ${
                  zipState.hasError
                    ? 'border-red-500/50 bg-red-500/[0.01] focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                    : zipState.isValid
                    ? 'border-emerald-500/50 bg-emerald-500/[0.01] focus:border-emerald-500 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                    : 'border-white/10 hover:bg-white/[0.04] focus:border-purple-500/50 focus:bg-white/[0.06] focus:shadow-[0_0_15px_rgba(168,85,247,0.15)]'
                }`}
              />
              {zipState.isValid && (
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-emerald-400">
                  <Check className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
                </div>
              )}
              {zipState.hasError && (
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-red-400">
                  <AlertCircle className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
                </div>
              )}
            </div>
            {errors.zipCode && (
              <p className="mt-1.5 text-xs font-medium text-red-400 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" /> {errors.zipCode.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
