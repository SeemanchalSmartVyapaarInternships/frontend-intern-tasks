"use client";

import { useState, useCallback, type BaseSyntheticEvent } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  personalDetailsSchema,
  contactInfoSchema,
  skillsExperienceSchema,
  fullFormSchema,
  type FullFormData,
} from "@/lib/validation/schemas";

import ProgressIndicator from "@/components/forms/ProgressIndicator";
import PersonalDetailsStep from "@/components/forms/PersonalDetailsStep";
import ContactInfoStep from "@/components/forms/ContactInfoStep";
import SkillsExperienceStep from "@/components/forms/SkillsExperienceStep";
import FinalReview from "@/components/forms/FinalReview";
import SuccessScreen from "@/components/forms/SuccessScreen";

const STEPS = [
  {
    id: 0,
    label: "Personal",
    icon: (
      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
      </svg>
    ),
    title: "Personal Details",
    subtitle: "Tell us a bit about yourself",
  },
  {
    id: 1,
    label: "Contact",
    icon: (
      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    title: "Contact Information",
    subtitle: "How can we reach you?",
  },
  {
    id: 2,
    label: "Skills",
    icon: (
      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      </svg>
    ),
    title: "Skills & Experience",
    subtitle: "Show us what you bring to the table",
  },
  {
    id: 3,
    label: "Review",
    icon: (
      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
        />
      </svg>
    ),
    title: "Final Review",
    subtitle: "Everything look good?",
  },
];

const stepSchemas = [
  personalDetailsSchema,
  contactInfoSchema,
  skillsExperienceSchema,
];

export default function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const methods = useForm<FullFormData>({
    resolver: zodResolver(fullFormSchema),
    mode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      gender: undefined,
      email: "",
      phone: "",
      address: "",
      city: "",
      pinCode: "",
      jobTitle: "",
      yearsOfExperience: "",
      skills: [],
      bio: "",
      portfolioUrl: "",
    },
  });

  const { handleSubmit, trigger, getValues, reset } = methods;

  const goNext = useCallback(async () => {
    if (currentStep < 3) {
      const schema = stepSchemas[currentStep];
      const fields = Object.keys(schema.shape) as (keyof FullFormData)[];
      const valid = await trigger(fields);

      if (!valid) return;

      setCurrentStep((s) => s + 1);
    }
  }, [currentStep, trigger]);

  const goBack = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep((s) => s - 1);
    }
  }, [currentStep]);

  const goToStep = useCallback((step: number) => {
    setCurrentStep(step);
  }, []);

  const onSubmit = useCallback(
    async (data: FullFormData) => {
      // Safety: only allow submit from the final review step
      if (currentStep !== 3 || isSubmitting) return;

      setIsSubmitting(true);
      await new Promise((res) => setTimeout(res, 10000));
      console.log("Form submitted:", data);
      setIsSubmitted(true);
      setIsSubmitting(false);
    },
    [currentStep, isSubmitting]
  );

  const handleFormSubmit = useCallback(
    (e?: BaseSyntheticEvent) => {
      // Block accidental submit from earlier steps
      if (currentStep !== 3 || isSubmitting) return;
      void handleSubmit(onSubmit)(e);
    },
    [currentStep, isSubmitting, handleSubmit, onSubmit]
  );

  const handleReset = useCallback(() => {
    reset();
    setCurrentStep(0);
    setIsSubmitted(false);
    setIsSubmitting(false);
  }, [reset]);

  const stepData = STEPS[currentStep];

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-violet-800/8 blur-3xl" />
      </div>

      <div className="relative w-full max-w-2xl">
        <div className="mb-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1.5 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
            <span className="text-xs font-medium text-violet-300">Profile Setup</span>
          </div>

          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            Build Your Profile
          </h1>

          <p className="mt-1.5 text-sm text-slate-400">
            Complete all four steps to set up your professional profile
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 shadow-2xl shadow-black/40 backdrop-blur-sm overflow-hidden">
          <div className="border-b border-slate-800 px-6 py-5">
            <ProgressIndicator steps={STEPS} currentStep={currentStep} />
          </div>

          <FormProvider {...methods}>
            <form onSubmit={handleFormSubmit}>
              <div className="px-6 pt-6 pb-4">
                {isSubmitted ? (
                  <SuccessScreen
                    name={getValues("firstName")}
                    onReset={handleReset}
                  />
                ) : (
                  <>
                    <div className="mb-6">
                      <h2 className="text-lg font-semibold text-white">
                        {stepData.title}
                      </h2>
                      <p className="text-sm text-slate-400">{stepData.subtitle}</p>
                    </div>

                    <div className="animate-in fade-in duration-300">
                      {currentStep === 0 && <PersonalDetailsStep />}
                      {currentStep === 1 && <ContactInfoStep />}
                      {currentStep === 2 && <SkillsExperienceStep />}
                      {currentStep === 3 && <FinalReview onEdit={goToStep} />}
                    </div>
                  </>
                )}
              </div>

              {!isSubmitted && (
                <div className="flex items-center justify-between border-t border-slate-800 px-6 py-4 mt-4">
                  <button
                    type="button"
                    onClick={goBack}
                    disabled={currentStep === 0}
                    className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-400 transition-all hover:bg-slate-800 hover:text-slate-200 disabled:opacity-0 disabled:pointer-events-none"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                    Back
                  </button>

                  <span className="text-xs text-slate-600 hidden sm:block">
                    {currentStep + 1} / {STEPS.length}
                  </span>

                  {currentStep < 3 ? (
                    <button
                      type="button"
                      onClick={goNext}
                      className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-violet-500 active:scale-95 shadow-lg shadow-violet-900/30"
                    >
                      Continue
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-violet-500 active:scale-95 shadow-lg shadow-violet-900/30 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8v8H4z"
                            />
                          </svg>
                          Submitting…
                        </>
                      ) : (
                        <>
                          Submit Profile
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}
            </form>
          </FormProvider>
        </div>

        <p className="mt-4 text-center text-xs text-slate-600">
          All fields marked <span className="text-violet-500">*</span> are required
        </p>
      </div>
    </div>
  );
}