'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Edit3, User, Phone, Award, Sparkles, AlertCircle, Check } from 'lucide-react';

export default function ReviewSubmit({ goToStep, isSubmitting }) {
  const { getValues, register, formState: { errors } } = useFormContext();
  const values = getValues();

  // Helper to extract initials from the full name
  const getInitials = (name) => {
    if (!name) return 'DV';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <div className="space-y-6">
      <div className="text-center md:text-left mb-6">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 flex items-center gap-2 justify-center md:justify-start">
          <Sparkles className="w-5 h-5 text-purple-400" />
          Review & Submit
        </h2>
        <p className="text-sm text-zinc-400 mt-1">Please double-check your information before final submission.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Digital Developer ID Card Widget */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">Candidate Pass Preview</label>
          <div className="relative overflow-hidden p-6 rounded-3xl border border-white/10 bg-zinc-950/80 backdrop-blur-xl text-white shadow-[0_15px_35px_rgba(0,0,0,0.4)] flex flex-col justify-between min-h-[300px]">
            {/* Glowing background grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />
            
            {/* Glowing Orbs */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-fuchsia-500/10 rounded-full blur-2xl pointer-events-none" />

            {/* Pass Header */}
            <div className="relative z-10 flex justify-between items-center">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-purple-400 block">SSC Developer ID</span>
                <span className="text-[9px] text-zinc-500 font-mono">ID: #{values.zipCode || '10001'}</span>
              </div>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 text-white font-bold text-xs flex items-center justify-center shadow-[0_0_10px_rgba(139,92,246,0.3)]">
                S
              </div>
            </div>

            {/* Pass Body */}
            <div className="relative z-10 flex gap-4 my-6 items-center">
              {/* Initials Avatar */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-violet-600 via-purple-600 to-fuchsia-500 text-white font-black text-xl flex items-center justify-center shadow-lg border border-white/15 shrink-0">
                {getInitials(values.fullName)}
              </div>
              <div className="space-y-1 overflow-hidden">
                <h4 className="font-bold text-base truncate text-white leading-tight" title={values.fullName || 'Developer Candidate'}>
                  {values.fullName || 'Developer Candidate'}
                </h4>
                <span className="inline-flex px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-[10px] text-purple-300 font-semibold tracking-wide capitalize">
                  {values.primarySkill === 'Other' ? (values.otherSkill || 'Other Skill') : (values.primarySkill || 'Core Discipline')}
                </span>
                <span className="block text-[11px] text-zinc-400 font-medium capitalize">
                  {values.experienceLevel ? `🌱 ${values.experienceLevel} Level` : 'Experience Level'}
                </span>
              </div>
            </div>

            {/* Pass Footer */}
            <div className="relative z-10 border-t border-white/5 pt-3.5 flex items-end justify-between gap-2">
              <div className="text-[10px] space-y-0.5 font-mono text-zinc-400 overflow-hidden">
                <span className="block truncate" title={values.email || 'email@domain.com'}>
                  {values.email || 'email@domain.com'}
                </span>
                <span className="block">{values.phone || '(000) 000-0000'}</span>
              </div>
              
              {/* Barcode */}
              <div className="flex flex-col items-center shrink-0">
                <div className="flex gap-[1.5px] items-end h-6 bg-white/5 px-2 py-0.5 rounded">
                  <div className="w-[1.5px] h-full bg-zinc-400" />
                  <div className="w-[2.5px] h-3/4 bg-zinc-400" />
                  <div className="w-[1px] h-full bg-zinc-400" />
                  <div className="w-[1.5px] h-2/3 bg-zinc-400" />
                  <div className="w-[2.5px] h-full bg-zinc-400" />
                  <div className="w-[1px] h-1/2 bg-zinc-400" />
                  <div className="w-[2px] h-5/6 bg-zinc-400" />
                  <div className="w-[1.5px] h-full bg-zinc-400" />
                  <div className="w-[2.5px] h-full bg-zinc-400" />
                </div>
                <span className="text-[7px] font-mono text-zinc-500 mt-1 uppercase">
                  SSC-26-{(values.fullName || 'DEV').substring(0, 3).toUpperCase()}-{(values.zipCode || '10001')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Editable Summary Details */}
        <div className="lg:col-span-7 space-y-4">
          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">Application Summary</label>
          
          {/* Personal Details Summary */}
          <div className="relative p-4 rounded-2xl border border-white/5 bg-[#05050f]/30 hover:border-white/10 transition-all duration-300">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-xs font-semibold text-purple-400 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" /> Personal Details
              </h3>
              <button
                type="button"
                onClick={() => goToStep(0)}
                className="text-zinc-500 hover:text-purple-400 p-1 rounded hover:bg-white/5 transition-all duration-200 flex items-center gap-0.5 text-[10px] font-semibold cursor-pointer"
              >
                <Edit3 className="w-3 h-3" /> Edit
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="block text-zinc-500">Full Name</span>
                <span className="font-semibold text-white truncate block">{values.fullName || 'Not provided'}</span>
              </div>
              <div>
                <span className="block text-zinc-500">Email Address</span>
                <span className="font-semibold text-white break-all block">{values.email || 'Not provided'}</span>
              </div>
              <div>
                <span className="block text-zinc-500">Date of Birth</span>
                <span className="font-semibold text-white block">{values.dob || 'Not provided'}</span>
              </div>
              <div>
                <span className="block text-zinc-500">Gender</span>
                <span className="font-semibold text-white capitalize block">{values.gender || 'Not provided'}</span>
              </div>
            </div>
          </div>

          {/* Contact Info Summary */}
          <div className="relative p-4 rounded-2xl border border-white/5 bg-[#05050f]/30 hover:border-white/10 transition-all duration-300">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-xs font-semibold text-purple-400 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" /> Contact Information
              </h3>
              <button
                type="button"
                onClick={() => goToStep(1)}
                className="text-zinc-500 hover:text-purple-400 p-1 rounded hover:bg-white/5 transition-all duration-200 flex items-center gap-0.5 text-[10px] font-semibold cursor-pointer"
              >
                <Edit3 className="w-3 h-3" /> Edit
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="block text-zinc-500">Phone Number</span>
                <span className="font-semibold text-white block">{values.phone || 'Not provided'}</span>
              </div>
              <div>
                <span className="block text-zinc-500">Street Address</span>
                <span className="font-semibold text-white block truncate">{values.address || 'Not provided'}</span>
              </div>
              <div>
                <span className="block text-zinc-500">City</span>
                <span className="font-semibold text-white block">{values.city || 'Not provided'}</span>
              </div>
              <div>
                <span className="block text-zinc-500">ZIP / Postal Code</span>
                <span className="font-semibold text-white uppercase block">{values.zipCode || 'Not provided'}</span>
              </div>
            </div>
          </div>

          {/* Skills & Experience Summary */}
          <div className="relative p-4 rounded-2xl border border-white/5 bg-[#05050f]/30 hover:border-white/10 transition-all duration-300">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-xs font-semibold text-purple-400 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" /> Skills & Experience
              </h3>
              <button
                type="button"
                onClick={() => goToStep(2)}
                className="text-zinc-500 hover:text-purple-400 p-1 rounded hover:bg-white/5 transition-all duration-200 flex items-center gap-0.5 text-[10px] font-semibold cursor-pointer"
              >
                <Edit3 className="w-3 h-3" /> Edit
              </button>
            </div>
            <div className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="block text-zinc-500">Primary Skill</span>
                  <span className="font-semibold text-white block capitalize">
                    {values.primarySkill === 'Other' ? values.otherSkill : values.primarySkill}
                  </span>
                </div>
                <div>
                  <span className="block text-zinc-500">Experience Level</span>
                  <span className="font-semibold text-white capitalize block">{values.experienceLevel || 'Not provided'}</span>
                </div>
              </div>
              
              {/* Secondary Skills tags */}
              <div>
                <span className="block text-zinc-500 mb-1">Secondary Skills</span>
                {values.secondarySkills && values.secondarySkills.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {values.secondarySkills.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/15 text-[10px] text-purple-300 font-semibold uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="font-semibold text-zinc-500 italic block">None selected</span>
                )}
              </div>

              <div>
                <span className="block text-zinc-500">Portfolio / GitHub URL</span>
                {values.portfolioUrl ? (
                  <a
                    href={values.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-purple-400 hover:underline break-all block"
                  >
                    {values.portfolioUrl}
                  </a>
                ) : (
                  <span className="font-semibold text-zinc-500 italic block">Not provided</span>
                )}
              </div>
              <div>
                <span className="block text-zinc-500">Professional Bio</span>
                <p className="font-semibold text-zinc-300 bg-white/[0.02] p-2.5 rounded-xl border border-white/5 mt-1 text-[11px] leading-relaxed whitespace-pre-wrap">
                  {values.bio || 'Not provided'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Declaration Checkbox */}
      <div className="pt-4 border-t border-white/5 space-y-2">
        <div className="flex items-start gap-3 p-1.5 rounded-xl bg-purple-500/[0.02] border border-purple-500/5 hover:bg-purple-500/[0.04] transition-all duration-200">
          <div className="flex items-center h-5">
            <input
              id="declaration"
              type="checkbox"
              {...register('declaration')}
              className={`w-4 h-4 rounded text-purple-600 focus:ring-purple-500 focus:ring-offset-zinc-950 focus:ring-2 cursor-pointer transition-colors ${
                errors.declaration ? 'border-red-500 bg-red-500/10' : 'border-white/20 bg-zinc-950'
              }`}
            />
          </div>
          <label htmlFor="declaration" className="text-xs text-zinc-400 leading-normal cursor-pointer select-none">
            I certify that the information provided is accurate and complete to the best of my knowledge. I understand that any false statements may result in disqualification.
          </label>
        </div>
        {errors.declaration && (
          <p className="mt-1 text-xs font-semibold text-red-400 flex items-center gap-1 animate-in slide-in-from-top-1 duration-200">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.declaration.message}
          </p>
        )}
      </div>
    </div>
  );
}
