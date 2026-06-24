"use client";

import { useWatch, useFormContext } from "react-hook-form";
import type { FullFormData } from "@/lib/validation/schemas";

interface FinalReviewProps {
  onEdit: (step: number) => void;
}

function ReviewSection({
  title, step, onEdit, children,
}: {
  title: string; step: number; onEdit: (step: number) => void; children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-700/60 bg-slate-800/40 overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-700/60 px-5 py-3.5">
        <h3 className="text-sm font-semibold text-slate-200">{title}</h3>
        <button
          type="button"
          onClick={() => onEdit(step)}
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-violet-400 transition-colors hover:bg-violet-500/10 hover:text-violet-300"
        >
          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Edit
        </button>
      </div>
      <div className="px-5 py-4">{children}</div>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value?: string | React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
      <span className="w-full text-xs font-medium text-slate-500 sm:w-36 sm:shrink-0 sm:text-right">{label}</span>
      <span className="text-sm text-slate-200 break-words">{value || "—"}</span>
    </div>
  );
}

const genderLabel: Record<string, string> = {
  male: "Male", female: "Female", "non-binary": "Non-binary", "prefer-not-to-say": "Prefer not to say",
};

export default function FinalReview({ onEdit }: FinalReviewProps) {
  const { control } = useFormContext<FullFormData>();

  const firstName        = useWatch({ control, name: "firstName" });
  const lastName         = useWatch({ control, name: "lastName" });
  const dateOfBirth      = useWatch({ control, name: "dateOfBirth" });
  const gender           = useWatch({ control, name: "gender" });
  const email            = useWatch({ control, name: "email" });
  const phone            = useWatch({ control, name: "phone" });
  const address          = useWatch({ control, name: "address" });
  const city             = useWatch({ control, name: "city" });
  const pinCode          = useWatch({ control, name: "pinCode" });
  const jobTitle         = useWatch({ control, name: "jobTitle" });
  const yearsOfExperience = useWatch({ control, name: "yearsOfExperience" });
  const skills           = useWatch({ control, name: "skills" });
  const portfolioUrl     = useWatch({ control, name: "portfolioUrl" });
  const bio              = useWatch({ control, name: "bio" });

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-400">
        Review your information below. Click <span className="text-violet-400 font-medium">Edit</span> on any section to make changes before submitting.
      </p>

      <ReviewSection title="Personal Details" step={0} onEdit={onEdit}>
        <div className="space-y-2.5">
          <ReviewRow label="Full Name" value={`${firstName || ""} ${lastName || ""}`.trim() || "—"} />
          <ReviewRow label="Date of Birth" value={dateOfBirth ? new Date(dateOfBirth).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "—"} />
          <ReviewRow label="Gender" value={gender ? genderLabel[gender] : "—"} />
        </div>
      </ReviewSection>

      <ReviewSection title="Contact Information" step={1} onEdit={onEdit}>
        <div className="space-y-2.5">
          <ReviewRow label="Email" value={email} />
          <ReviewRow label="Phone" value={phone} />
          <ReviewRow label="Address" value={address} />
          <ReviewRow label="City" value={city} />
          <ReviewRow label="PIN / ZIP" value={pinCode} />
        </div>
      </ReviewSection>

      <ReviewSection title="Skills & Experience" step={2} onEdit={onEdit}>
        <div className="space-y-2.5">
          <ReviewRow label="Job Title" value={jobTitle} />
          <ReviewRow label="Experience" value={yearsOfExperience ? `${yearsOfExperience} year${parseFloat(yearsOfExperience) !== 1 ? "s" : ""}` : "—"} />
          <ReviewRow
            label="Skills"
            value={
              skills && skills.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((s) => (
                    <span key={s} className="inline-block rounded-full bg-violet-500/15 border border-violet-500/30 px-2.5 py-0.5 text-xs font-medium text-violet-300">
                      {s}
                    </span>
                  ))}
                </div>
              ) : "—"
            }
          />
          {portfolioUrl && (
            <ReviewRow
              label="Portfolio"
              value={
                <a href={portfolioUrl} target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300 underline underline-offset-2 transition-colors text-sm">
                  {portfolioUrl}
                </a>
              }
            />
          )}
          <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
            <span className="w-full text-xs font-medium text-slate-500 sm:w-36 sm:shrink-0 sm:text-right">Bio</span>
            <p className="text-sm text-slate-200 leading-relaxed">{bio || "—"}</p>
          </div>
        </div>
      </ReviewSection>

      <div className="flex items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3.5">
        <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-xs text-emerald-300/80 leading-relaxed">
          By submitting, you confirm that all information provided is accurate and complete.
        </p>
      </div>
    </div>
  );
}