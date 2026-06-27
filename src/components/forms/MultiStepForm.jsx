'use client';

import React, { useState, useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowLeft, ArrowRight, CheckCircle, Sparkles, RefreshCw, Info, X } from 'lucide-react';

import { combinedSchema } from '@/lib/validation/schemas';
import ProgressBar from './ProgressBar';
import PersonalDetails from './PersonalDetails';
import ContactInfo from './ContactInfo';
import SkillsExperience from './SkillsExperience';
import ReviewSubmit from './ReviewSubmit';

// Mapping of fields belonging to each step for validation trigger check
const STEP_FIELDS = [
  ['fullName', 'email', 'dob', 'gender'],
  ['phone', 'address', 'city', 'zipCode'],
  ['primarySkill', 'experienceLevel', 'portfolioUrl', 'bio', 'otherSkill', 'secondarySkills'],
  ['declaration'],
];

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 50 : -50,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction < 0 ? 50 : -50,
    opacity: 0,
  }),
};

export default function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Toast Notification States
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  const methods = useForm({
    resolver: zodResolver(combinedSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      email: '',
      dob: '',
      gender: '',
      phone: '',
      address: '',
      city: '',
      zipCode: '',
      primarySkill: '',
      experienceLevel: '',
      portfolioUrl: '',
      bio: '',
      otherSkill: '',
      secondarySkills: [],
      declaration: false,
    },
  });

  const { trigger, handleSubmit, reset, watch, formState: { errors } } = methods;

  // 1. Restore draft on mount
  useEffect(() => {
    setIsMounted(true);
    const saved = localStorage.getItem('ssc_application_form');
    if (saved) {
      try {
        const { values: savedValues, currentStep: savedStep } = JSON.parse(saved);
        reset(savedValues);
        if (savedStep >= 0 && savedStep <= 3) {
          setCurrentStep(savedStep);
        }
        setToastMessage('We restored your draft application.');
        setShowToast(true);
      } catch (e) {
        console.error('Failed to load draft from localStorage:', e);
      }
    }
  }, [reset]);

  // 2. Autosave draft on form changes
  const watchedValues = watch();
  useEffect(() => {
    if (isMounted && !isSubmitted) {
      localStorage.setItem('ssc_application_form', JSON.stringify({
        values: watchedValues,
        currentStep
      }));
    }
  }, [watchedValues, currentStep, isMounted, isSubmitted]);

  // Toast Auto-Dismiss
  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const handleNext = async () => {
    const fieldsToValidate = STEP_FIELDS[currentStep];
    const isStepValid = await trigger(fieldsToValidate);
    
    if (isStepValid) {
      setDirection(1);
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setDirection(-1);
    setCurrentStep((prev) => prev - 1);
  };

  const goToStep = async (stepIndex) => {
    // Prevent going forward to steps that are not validated
    if (stepIndex > currentStep) {
      // Validate all intermediate steps
      let allValid = true;
      for (let i = currentStep; i < stepIndex; i++) {
        const isValid = await trigger(STEP_FIELDS[i]);
        if (!isValid) {
          allValid = false;
          // Jump to the step with error
          setDirection(i > currentStep ? 1 : -1);
          setCurrentStep(i);
          break;
        }
      }
      if (allValid) {
        setDirection(stepIndex > currentStep ? 1 : -1);
        setCurrentStep(stepIndex);
      }
    } else {
      setDirection(stepIndex > currentStep ? 1 : -1);
      setCurrentStep(stepIndex);
    }
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    // Simulate API request delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Clear autosave draft
    localStorage.removeItem('ssc_application_form');
    
    // Trigger confetti explosion!
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#a855f7', '#ec4899', '#3b82f6', '#10b981'],
    });
  };

  // If validation fails on submit, jump to the first step containing errors
  const onInvalidSubmit = (submitErrors) => {
    const errorFields = Object.keys(submitErrors);
    if (errorFields.length === 0) return;

    for (let i = 0; i < STEP_FIELDS.length; i++) {
      if (STEP_FIELDS[i].some(field => errorFields.includes(field))) {
        setDirection(i > currentStep ? 1 : -1);
        setCurrentStep(i);
        setToastMessage(`Please correct errors in Step ${i + 1}`);
        setShowToast(true);
        break;
      }
    }
  };

  const handleReset = () => {
    localStorage.removeItem('ssc_application_form');
    reset({
      fullName: '',
      email: '',
      dob: '',
      gender: '',
      phone: '',
      address: '',
      city: '',
      zipCode: '',
      primarySkill: '',
      experienceLevel: '',
      portfolioUrl: '',
      bio: '',
      otherSkill: '',
      secondarySkills: [],
      declaration: false,
    });
    setCurrentStep(0);
    setDirection(0);
    setIsSubmitted(false);
    setShowToast(false);
  };

  const handleDiscardDraft = () => {
    handleReset();
    setToastMessage('Draft discarded. Started a new application.');
    setShowToast(true);
  };

  // Render components based on active step
  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return <PersonalDetails />;
      case 1:
        return <ContactInfo />;
      case 2:
        return <SkillsExperience />;
      case 3:
        return <ReviewSubmit goToStep={goToStep} isSubmitting={isSubmitting} />;
      default:
        return null;
    }
  };

  if (!isMounted) {
    return (
      <div className="w-full max-w-2xl mx-auto flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-3">
          <svg className="animate-spin h-8 w-8 text-purple-500" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="text-zinc-500 text-sm font-semibold">Initializing Smart Form...</span>
        </div>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="w-full max-w-xl mx-auto p-8 rounded-3xl border border-emerald-500/20 bg-emerald-500/[0.02] backdrop-blur-xl text-center shadow-[0_0_50px_rgba(16,185,129,0.1)]"
      >
        <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-full bg-emerald-500/10 text-emerald-400 mb-6 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2, stiffness: 200 }}
          >
            <CheckCircle className="w-12 h-12 stroke-[2.5]" />
          </motion.div>
          <span className="absolute inset-0 rounded-full border-2 border-emerald-400 animate-ping opacity-25" />
        </div>

        <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200">
          Submission Successful!
        </h2>
        <p className="text-zinc-400 mt-3 text-sm max-w-md mx-auto leading-relaxed">
          Your profile application has been validated and recorded. Our recruitment team will review your skills and get in touch with you shortly.
        </p>

        <div className="mt-8">
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] text-white text-sm font-semibold transition-all duration-300 hover:scale-[1.02] cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> Start New Application
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto relative animate-in fade-in duration-300">
      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute -top-16 left-4 right-4 z-50 flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-purple-500/20 bg-zinc-900/90 backdrop-blur-md shadow-2xl text-xs sm:text-sm text-white"
          >
            <div className="flex items-center gap-2 text-purple-300 font-medium">
              <Info className="w-4 h-4 shrink-0 text-purple-400" />
              <span>{toastMessage}</span>
            </div>
            <div className="flex items-center gap-2">
              {toastMessage.includes('restored') && (
                <button
                  type="button"
                  onClick={handleDiscardDraft}
                  className="px-2.5 py-1 rounded-md bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 font-semibold border border-purple-500/15 transition-all text-xs cursor-pointer"
                >
                  Start Fresh
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowToast(false)}
                className="text-zinc-500 hover:text-white p-1 rounded-md hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step Progress Tracker */}
      <ProgressBar currentStep={currentStep} goToStep={goToStep} />

      {/* Main Glassmorphic Form Card */}
      <div className="relative p-6 sm:p-8 rounded-3xl border border-white/10 bg-zinc-950/45 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-fuchsia-500/10 rounded-full blur-[80px] pointer-events-none" />

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit, onInvalidSubmit)} className="space-y-6" noValidate>
            {/* Step Content Wrapper with Transitions */}
            <div className="min-h-[380px] relative">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentStep}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="w-full"
                >
                  {renderStepContent()}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Step Navigation Controls */}
            <div className="flex justify-between items-center pt-6 border-t border-white/5">
              {currentStep > 0 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.02] border border-white/10 text-zinc-300 hover:text-white hover:bg-white/[0.06] font-semibold text-sm transition-all duration-200 cursor-pointer disabled:opacity-50"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              ) : (
                <div />
              )}

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-semibold text-sm shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] transition-all duration-300 hover:scale-[1.02] cursor-pointer"
                >
                  Next <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-semibold text-sm shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] transition-all duration-300 hover:scale-[1.02] cursor-pointer disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-1 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Application <Sparkles className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}
