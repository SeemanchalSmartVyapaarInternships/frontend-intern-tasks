'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Link, FileText, Sparkles, Terminal, Check, AlertCircle } from 'lucide-react';

const SKILL_OPTIONS = [
  'React / Next.js',
  'Vue.js / Nuxt.js',
  'Angular',
  'Node.js / Express',
  'Python / Django / FastAPI',
  'UI/UX Design / Figma',
  'Product Management',
  'Mobile Dev (React Native/Flutter)',
  'Data Science / AI / ML',
  'Cybersecurity',
  'Other',
];

const EXPERIENCE_OPTIONS = [
  { value: 'beginner', label: 'Beginner', desc: '0 - 2 years', emoji: '🌱' },
  { value: 'intermediate', label: 'Intermediate', desc: '2 - 5 years', emoji: '💻' },
  { value: 'expert', label: 'Expert', desc: '5+ years', emoji: '🚀' },
];

const SECONDARY_SKILLS_LIST = [
  'HTML5 / CSS3',
  'JavaScript',
  'TypeScript',
  'Next.js',
  'Tailwind CSS',
  'Node.js',
  'Express',
  'GraphQL',
  'REST APIs',
  'PostgreSQL',
  'MongoDB',
  'Git / GitHub',
  'Docker',
  'Jest / RTL',
  'Figma',
];

export default function SkillsExperience() {
  const { register, watch, setValue, formState: { errors, touchedFields } } = useFormContext();
  const selectedExp = watch('experienceLevel');
  const selectedPrimary = watch('primarySkill');
  const selectedSecondary = watch('secondarySkills') || [];
  const bioText = watch('bio') || '';

  const getFieldState = (fieldName) => {
    const hasError = !!errors[fieldName];
    const isTouched = !!touchedFields[fieldName];
    const value = watch(fieldName);
    // Handle array specially
    if (Array.isArray(value)) {
      return { hasError, isValid: isTouched && !hasError && value.length > 0 };
    }
    const isValid = isTouched && !hasError && value && value.trim() !== '';
    return { hasError, isValid };
  };

  const primaryState = getFieldState('primarySkill');
  const otherSkillState = getFieldState('otherSkill');
  const portfolioState = getFieldState('portfolioUrl');
  const bioState = getFieldState('bio');

  const toggleSecondarySkill = (skill) => {
    let updated;
    if (selectedSecondary.includes(skill)) {
      updated = selectedSecondary.filter((s) => s !== skill);
    } else {
      updated = [...selectedSecondary, skill];
    }
    setValue('secondarySkills', updated, { shouldValidate: true });
  };

  return (
    <div className="space-y-6">
      <div className="text-center md:text-left mb-6">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 flex items-center gap-2 justify-center md:justify-start">
          <Sparkles className="w-5 h-5 text-purple-400" />
          Skills & Experience
        </h2>
        <p className="text-sm text-zinc-400 mt-1">Tell us about your professional background.</p>
      </div>

      <div className="space-y-5">
        {/* Primary Skill */}
        <div>
          <label className="block text-sm font-semibold text-zinc-300 mb-2">Primary Skill</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
              <Award className="w-5 h-5" />
            </div>
            <select
              {...register('primarySkill')}
              className={`w-full pl-11 pr-10 py-3 bg-zinc-950 border rounded-xl text-white appearance-none focus:outline-none transition-all duration-300 cursor-pointer ${
                primaryState.hasError
                  ? 'border-red-500/50 bg-red-500/[0.01] focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                  : primaryState.isValid
                  ? 'border-emerald-500/50 bg-emerald-500/[0.01] focus:border-emerald-500 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                  : 'border-white/10 hover:bg-white/[0.04] focus:border-purple-500/50 focus:bg-white/[0.06] focus:shadow-[0_0_15px_rgba(168,85,247,0.15)]'
              }`}
            >
              <option value="" disabled>Select your core discipline</option>
              {SKILL_OPTIONS.map((skill) => (
                <option key={skill} value={skill} className="bg-zinc-950 text-white">{skill}</option>
              ))}
            </select>
            
            {/* Success checkmark */}
            {primaryState.isValid && selectedPrimary !== 'Other' && (
              <div className="absolute inset-y-0 right-10 flex items-center pointer-events-none text-emerald-400">
                <Check className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
              </div>
            )}
            
            {/* Custom dropdown arrow */}
            <div className="absolute inset-y-0 right-0 flex items-center pr-3.5 pointer-events-none text-zinc-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          {errors.primarySkill && (
            <p className="mt-1.5 text-xs font-medium text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" /> {errors.primarySkill.message}
            </p>
          )}
        </div>

        {/* Conditional Custom Skill Field */}
        <AnimatePresence>
          {selectedPrimary === 'Other' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="pt-1 pb-1">
                <label className="block text-sm font-semibold text-zinc-300 mb-2">Specify Other Skill</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                    <Terminal className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    placeholder="e.g. Svelte, Rust, Go"
                    {...register('otherSkill')}
                    className={`w-full pl-11 pr-11 py-3 bg-[#05050f]/60 border rounded-xl text-white placeholder-zinc-500 focus:outline-none transition-all duration-300 ${
                      otherSkillState.hasError
                        ? 'border-red-500/50 bg-red-500/[0.01] focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                        : otherSkillState.isValid
                        ? 'border-emerald-500/50 bg-emerald-500/[0.01] focus:border-emerald-500 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                        : 'border-white/10 hover:bg-white/[0.04] focus:border-purple-500/50 focus:bg-white/[0.06] focus:shadow-[0_0_15px_rgba(168,85,247,0.15)]'
                    }`}
                  />
                  {otherSkillState.isValid && (
                    <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-emerald-400">
                      <Check className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
                    </div>
                  )}
                  {otherSkillState.hasError && (
                    <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-red-400">
                      <AlertCircle className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
                    </div>
                  )}
                </div>
                {errors.otherSkill && (
                  <p className="mt-1.5 text-xs font-medium text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" /> {errors.otherSkill.message}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Experience Level */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-semibold text-zinc-300">Experience Level</label>
            {selectedExp && !errors.experienceLevel && (
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 animate-in fade-in duration-200">
                <Check className="w-3.5 h-3.5" /> Selected
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {EXPERIENCE_OPTIONS.map((option) => {
              const isSelected = selectedExp === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setValue('experienceLevel', option.value, { shouldValidate: true })}
                  className={`flex items-center p-4 rounded-xl border-2 transition-all duration-300 text-left cursor-pointer ${
                    isSelected
                      ? 'border-purple-500 bg-purple-500/10 text-white shadow-[0_0_20px_rgba(168,85,247,0.2)]'
                      : 'border-white/5 bg-white/[0.01] text-zinc-400 hover:border-white/10 hover:bg-white/[0.03] hover:text-zinc-200'
                  }`}
                >
                  <span className="text-3xl mr-4">{option.emoji}</span>
                  <div>
                    <span className="block text-sm font-semibold leading-tight">{option.label}</span>
                    <span className="block text-xs text-zinc-500 mt-0.5">{option.desc}</span>
                  </div>
                </button>
              );
            })}
          </div>
          {errors.experienceLevel && (
            <p className="mt-2 text-xs font-medium text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" /> {errors.experienceLevel.message}
            </p>
          )}
        </div>

        {/* Secondary Skills Tag Selector */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-semibold text-zinc-300">
              Secondary Skills <span className="text-zinc-500 text-xs font-normal">(Select at least one)</span>
            </label>
            {selectedSecondary.length > 0 && !errors.secondarySkills && (
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 animate-in fade-in duration-200">
                <Check className="w-3.5 h-3.5" /> {selectedSecondary.length} Selected
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2 p-3.5 bg-[#05050f]/60 border border-white/10 rounded-2xl max-h-[160px] overflow-y-auto scrollbar-thin">
            {SECONDARY_SKILLS_LIST.map((skill) => {
              const isSelected = selectedSecondary.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSecondarySkill(skill)}
                  className={`px-3.5 py-1.5 rounded-lg border text-xs font-medium transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-purple-500/10 border-purple-500/50 text-purple-300 shadow-[0_0_12px_rgba(168,85,247,0.15)]'
                      : 'bg-[#0a0a14] border-white/5 text-zinc-400 hover:border-white/10 hover:text-zinc-300'
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
          {errors.secondarySkills && (
            <p className="mt-2 text-xs font-medium text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" /> {errors.secondarySkills.message}
            </p>
          )}
        </div>

        {/* Portfolio / GitHub URL */}
        <div>
          <label className="block text-sm font-semibold text-zinc-300 mb-2">
            Portfolio or GitHub URL <span className="text-zinc-500 text-xs font-normal">(Optional)</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
              <Link className="w-5 h-5" />
            </div>
            <input
              type="url"
              placeholder="https://github.com/yourusername"
              {...register('portfolioUrl')}
              className={`w-full pl-11 pr-11 py-3 bg-[#05050f]/60 border rounded-xl text-white placeholder-zinc-500 focus:outline-none transition-all duration-300 ${
                portfolioState.hasError
                  ? 'border-red-500/50 bg-red-500/[0.01] focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                  : portfolioState.isValid
                  ? 'border-emerald-500/50 bg-emerald-500/[0.01] focus:border-emerald-500 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                  : 'border-white/10 hover:bg-white/[0.04] focus:border-purple-500/50 focus:bg-white/[0.06] focus:shadow-[0_0_15px_rgba(168,85,247,0.15)]'
              }`}
            />
            {portfolioState.isValid && (
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-emerald-400">
                <Check className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
              </div>
            )}
            {portfolioState.hasError && (
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-red-400">
                <AlertCircle className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
              </div>
            )}
          </div>
          {errors.portfolioUrl && (
            <p className="mt-1.5 text-xs font-medium text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" /> {errors.portfolioUrl.message}
            </p>
          )}
        </div>

        {/* Professional Bio */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-semibold text-zinc-300">Professional Bio</label>
            <span className={`text-xs ${bioText.length < 20 || bioText.length > 500 ? 'text-zinc-500' : 'text-purple-400 font-semibold'}`}>
              {bioText.length} / 500
            </span>
          </div>
          <div className="relative">
            <div className="absolute top-3.5 left-3.5 pointer-events-none text-zinc-500">
              <FileText className="w-5 h-5" />
            </div>
            <textarea
              placeholder="Write a brief summary about your career goals, projects, and achievements..."
              rows={4}
              {...register('bio')}
              className={`w-full pl-11 pr-11 py-3 bg-[#05050f]/60 border rounded-xl text-white placeholder-zinc-500 focus:outline-none transition-all duration-300 resize-none ${
                bioState.hasError
                  ? 'border-red-500/50 bg-red-500/[0.01] focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                  : bioState.isValid
                  ? 'border-emerald-500/50 bg-emerald-500/[0.01] focus:border-emerald-500 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                  : 'border-white/10 hover:bg-white/[0.04] focus:border-purple-500/50 focus:bg-white/[0.06] focus:shadow-[0_0_15px_rgba(168,85,247,0.15)]'
              }`}
            />
            {bioState.isValid && (
              <div className="absolute top-3.5 right-3.5 flex items-center pointer-events-none text-emerald-400">
                <Check className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
              </div>
            )}
            {bioState.hasError && (
              <div className="absolute top-3.5 right-3.5 flex items-center pointer-events-none text-red-400">
                <AlertCircle className="w-4 h-4 animate-in fade-in zoom-in duration-200" />
              </div>
            )}
          </div>
          {errors.bio && (
            <p className="mt-1.5 text-xs font-medium text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" /> {errors.bio.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
