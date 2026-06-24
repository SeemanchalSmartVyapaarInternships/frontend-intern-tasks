"use client";

import { useState, KeyboardEvent } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import type { FullFormData } from "@/lib/validation/schemas";

const SUGGESTED_SKILLS = [
  "React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS",
  "Node.js", "Python", "SQL", "Git", "Figma", "AWS", "Docker",
];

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

export default function SkillsExperienceStep() {
  const {
    register,
    setValue,
    formState: { errors },
  } = useFormContext<FullFormData>();

  const skills: string[] = useWatch({ name: "skills" }) || [];
  const bio = useWatch({ name: "bio" }) || "";
  const [skillInput, setSkillInput] = useState("");

  const addSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (!trimmed || skills.includes(trimmed) || skills.length >= 15) return;
    setValue("skills", [...skills, trimmed], { shouldValidate: true });
    setSkillInput("");
  };

  const removeSkill = (skill: string) => {
    setValue(
      "skills",
      skills.filter((s) => s !== skill),
      { shouldValidate: true }
    );
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addSkill(skillInput);
    }
  };

  const inputCls = (hasError: boolean) =>
    `w-full rounded-lg border bg-slate-800/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-200 focus:ring-2 ${
      hasError
        ? "border-red-500/70 focus:ring-red-500/30"
        : "border-slate-700 focus:border-violet-500 focus:ring-violet-500/25"
    }`;

  return (
    <div className="space-y-6">
      {/* Job Title */}
      <div className="space-y-1.5">
        <label htmlFor="jobTitle" className="block text-sm font-medium text-slate-300">
          Current / Desired Job Title <span className="text-violet-400">*</span>
        </label>
        <input
          id="jobTitle"
          type="text"
          placeholder="Frontend Developer"
          {...register("jobTitle")}
          className={inputCls(!!errors.jobTitle)}
        />
        {errors.jobTitle && <ErrorMsg msg={errors.jobTitle.message!} />}
      </div>

      {/* Years of Experience */}
      <div className="space-y-1.5">
        <label htmlFor="yearsOfExperience" className="block text-sm font-medium text-slate-300">
          Years of Experience <span className="text-violet-400">*</span>
        </label>
        <input
          id="yearsOfExperience"
          type="number"
          min="0"
          max="50"
          step="0.5"
          placeholder="1.5"
          {...register("yearsOfExperience")}
          className={inputCls(!!errors.yearsOfExperience)}
        />
        {errors.yearsOfExperience && (
          <ErrorMsg msg={errors.yearsOfExperience.message!} />
        )}
      </div>

      {/* Skills */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-slate-300">
          Skills <span className="text-violet-400">*</span>
          <span className="ml-2 text-xs font-normal text-slate-500">
            ({skills.length}/15)
          </span>
        </label>

        {/* Skill chips */}
        {skills.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 border border-violet-500/30 px-3 py-1 text-xs font-medium text-violet-300"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  className="rounded-full text-violet-400 hover:text-white transition-colors"
                  aria-label={`Remove ${skill}`}
                >
                  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Skill input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a skill and press Enter"
            className={`flex-1 rounded-lg border bg-slate-800/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-200 focus:ring-2 ${
              errors.skills
                ? "border-red-500/70 focus:ring-red-500/30"
                : "border-slate-700 focus:border-violet-500 focus:ring-violet-500/25"
            }`}
            disabled={skills.length >= 15}
          />
          <button
            type="button"
            onClick={() => addSkill(skillInput)}
            disabled={!skillInput.trim() || skills.length >= 15}
            className="rounded-lg bg-violet-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Add
          </button>
        </div>

        {/* Suggestions */}
        <div className="flex flex-wrap gap-1.5">
          {SUGGESTED_SKILLS.filter((s) => !skills.includes(s)).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => addSkill(s)}
              disabled={skills.length >= 15}
              className="rounded-full border border-slate-700 bg-slate-800/40 px-2.5 py-1 text-xs text-slate-400 transition-colors hover:border-violet-500/50 hover:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              + {s}
            </button>
          ))}
        </div>

        {errors.skills && (
          <ErrorMsg msg={errors.skills.message || (errors.skills as { message?: string }).message || "Add at least one skill"} />
        )}
      </div>

      {/* Portfolio URL */}
      <div className="space-y-1.5">
        <label htmlFor="portfolioUrl" className="block text-sm font-medium text-slate-300">
          Portfolio / GitHub URL
          <span className="ml-2 text-xs font-normal text-slate-500">(optional)</span>
        </label>
        <input
          id="portfolioUrl"
          type="url"
          placeholder="https://github.com/yourusername"
          {...register("portfolioUrl")}
          className={inputCls(!!errors.portfolioUrl)}
        />
        {errors.portfolioUrl && <ErrorMsg msg={errors.portfolioUrl.message!} />}
      </div>

      {/* Bio */}
      <div className="space-y-1.5">
        <label htmlFor="bio" className="block text-sm font-medium text-slate-300">
          Professional Bio <span className="text-violet-400">*</span>
        </label>
        <textarea
          id="bio"
          rows={4}
          placeholder="Tell us about your background, goals, and what drives you..."
          {...register("bio")}
          className={`w-full resize-none rounded-lg border bg-slate-800/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-200 focus:ring-2 ${
            errors.bio
              ? "border-red-500/70 focus:ring-red-500/30"
              : "border-slate-700 focus:border-violet-500 focus:ring-violet-500/25"
          }`}
        />
        <div className="flex items-start justify-between">
          {errors.bio ? (
            <ErrorMsg msg={errors.bio.message!} />
          ) : (
            <span />
          )}
          <span
            className={`text-xs ${
              bio.length > 450
                ? "text-amber-400"
                : bio.length > 500
                ? "text-red-400"
                : "text-slate-500"
            }`}
          >
            {bio.length}/500
          </span>
        </div>
      </div>
    </div>
  );
}
