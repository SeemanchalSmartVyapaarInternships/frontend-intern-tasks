'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { User, Mail, Calendar, Sparkles, Check, AlertCircle } from 'lucide-react';

const GENDER_OPTIONS = [
  { value: 'male', label: 'Male', emoji: '👨' },
  { value: 'female', label: 'Female', emoji: '👩' },
  { value: 'other', label: 'Other', emoji: '✨' },
  { value: 'prefer-not-to-say', label: 'Prefer not to say', emoji: '🤫' },
];

export default function PersonalDetails() {
  const { register, watch, setValue, formState: { errors, touchedFields } } = useFormContext();
  const selectedGender = watch('gender');
  const dobVal = watch('dob');

  // Helper to determine field validation state
  const getFieldState = (fieldName) => {
    const hasError = !!errors[fieldName];
    const isTouched = !!touchedFields[fieldName];
    const value = watch(fieldName);
    const isValid = isTouched && !hasError && value && value.trim() !== '';
    return { hasError, isValid };
  };

  const nameState = getFieldState('fullName');
  const emailState = getFieldState('email');
  const dobState = getFieldState('dob');

  // Real-time Age Calculation
  const calculateAge = (dateStr) => {
    if (!dateStr) return null;
    const birthDate = new Date(dateStr);
    if (isNaN(birthDate.getTime())) return null;
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const age = calculateAge(dobVal);

  // Auto Capitalize Name Inputs
  const handleNameChange = (e) => {
    const value = e.target.value;
    const capitalized = value
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
    setValue('fullName', capitalized, { shouldValidate: true });
  };

  return (
    <div className="space-y-6">
      <div className="text-center md:text-left mb-6">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 flex items-center gap-2 justify-center md:justify-start">
          <Sparkles className="w-5 h-5 text-purple-400" />
          Personal Details
        </h2>
        <p className="text-sm text-zinc-400 mt-1">Please enter your basic identification info.</p>
      </div>

      <div className="space-y-5">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-semibold text-zinc-300 mb-2">Full Name</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
              <User className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder="John Doe"
              {...register('fullName', {
                onChange: handleNameChange
              })}
              className={`w-full pl-11 pr-11 py-3 bg-[#05050f]/60 border rounded-xl text-white placeholder-zinc-500 focus:outline-none transition-all duration-300 ${
                nameState.hasError
                  ? 'border-red-500/50 bg-red-500/[0.01] focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                  : nameState.isValid
                  ? 'border-emerald-500/50 bg-emerald-500/[0.01] focus:border-emerald-500 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                  : 'border-white/10 hover:bg-white/[0.04] focus:border-purple-500/50 focus:bg-white/[0.06] focus:shadow-[0_0_15px_rgba(168,85,247,0.15)]'
              }`}
            />
            {nameState.isValid && (
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-emerald-400">
                <Check className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
              </div>
            )}
            {nameState.hasError && (
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-red-400">
                <AlertCircle className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
              </div>
            )}
          </div>
          {errors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" /> {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label className="block text-sm font-semibold text-zinc-300 mb-2">Email Address</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
              <Mail className="w-5 h-5" />
            </div>
            <input
              type="email"
              placeholder="john.doe@example.com"
              {...register('email')}
              className={`w-full pl-11 pr-11 py-3 bg-[#05050f]/60 border rounded-xl text-white placeholder-zinc-500 focus:outline-none transition-all duration-300 ${
                emailState.hasError
                  ? 'border-red-500/50 bg-red-500/[0.01] focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                  : emailState.isValid
                  ? 'border-emerald-500/50 bg-emerald-500/[0.01] focus:border-emerald-500 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                  : 'border-white/10 hover:bg-white/[0.04] focus:border-purple-500/50 focus:bg-white/[0.06] focus:shadow-[0_0_15px_rgba(168,85,247,0.15)]'
              }`}
            />
            {emailState.isValid && (
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-emerald-400">
                <Check className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
              </div>
            )}
            {emailState.hasError && (
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-red-400">
                <AlertCircle className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
              </div>
            )}
          </div>
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" /> {errors.email.message}
            </p>
          )}
        </div>

        {/* Date of Birth */}
        <div>
          <label className="block text-sm font-semibold text-zinc-300 mb-2">Date of Birth</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
              <Calendar className="w-5 h-5" />
            </div>
            <input
              type="date"
              {...register('dob')}
              className={`w-full pl-11 pr-11 py-3 bg-[#05050f]/60 border rounded-xl text-white placeholder-zinc-500 focus:outline-none transition-all duration-300 [color-scheme:dark] ${
                dobState.hasError
                  ? 'border-red-500/50 bg-red-500/[0.01] focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                  : dobState.isValid
                  ? 'border-emerald-500/50 bg-emerald-500/[0.01] focus:border-emerald-500 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                  : 'border-white/10 hover:bg-white/[0.04] focus:border-purple-500/50 focus:bg-white/[0.06] focus:shadow-[0_0_15px_rgba(168,85,247,0.15)]'
              }`}
            />
            {dobState.isValid && (
              <div className="absolute inset-y-0 right-0 pr-10 flex items-center pointer-events-none text-emerald-400">
                <Check className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
              </div>
            )}
            {dobState.hasError && (
              <div className="absolute inset-y-0 right-0 pr-10 flex items-center pointer-events-none text-red-400">
                <AlertCircle className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
              </div>
            )}
          </div>
          {age !== null && !isNaN(age) && (
            <div className={`mt-2 text-xs font-semibold flex items-center gap-1 animate-in slide-in-from-top-1 duration-200 ${age >= 18 ? 'text-emerald-400' : 'text-red-400'}`}>
              {age >= 18 ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Age: {age} years old (Eligible)
                </>
              ) : (
                <>
                  <AlertCircle className="w-3.5 h-3.5" /> Age: {age} years old (Under 18 - Must be 18+)
                </>
              )}
            </div>
          )}
          {errors.dob && (
            <p className="mt-1.5 text-xs font-medium text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" /> {errors.dob.message}
            </p>
          )}
        </div>

        {/* Gender Selection */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-semibold text-zinc-300">Gender</label>
            {selectedGender && !errors.gender && (
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 animate-in fade-in duration-200">
                <Check className="w-3.5 h-3.5" /> Selected
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {GENDER_OPTIONS.map((option) => {
              const isSelected = selectedGender === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setValue('gender', option.value, { shouldValidate: true })}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'border-purple-500 bg-purple-500/10 text-white shadow-[0_0_20px_rgba(168,85,247,0.2)]'
                      : 'border-white/5 bg-white/[0.01] text-zinc-400 hover:border-white/10 hover:bg-white/[0.03] hover:text-zinc-200'
                  }`}
                >
                  <span className="text-2xl mb-1.5">{option.emoji}</span>
                  <span className="text-xs font-semibold text-center leading-tight">{option.label}</span>
                </button>
              );
            })}
          </div>
          {errors.gender && (
            <p className="mt-2 text-xs font-medium text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" /> {errors.gender.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
