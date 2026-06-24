"use client";

interface Step {
  id: number;
  label: string;
  icon: React.ReactNode;
}

interface ProgressIndicatorProps {
  steps: Step[];
  currentStep: number;
}

export default function ProgressIndicator({ steps, currentStep }: ProgressIndicatorProps) {
  return (
    <div className="w-full">
      {/* Desktop: horizontal stepper */}
      <div className="hidden sm:flex items-center justify-between relative">
        {/* Connecting line */}
        <div className="absolute top-5 left-0 right-0 h-px bg-slate-700/80 z-0" />
        <div
          className="absolute top-5 left-0 h-px bg-violet-500 z-0 transition-all duration-500 ease-in-out"
          style={{
            width: `${(currentStep / (steps.length - 1)) * 100}%`,
          }}
        />

        {steps.map((step) => {
          const isCompleted = currentStep > step.id;
          const isActive = currentStep === step.id;

          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center gap-2.5">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                  isCompleted
                    ? "border-violet-500 bg-violet-500 text-white"
                    : isActive
                    ? "border-violet-500 bg-slate-900 text-violet-400 shadow-[0_0_16px_rgba(139,92,246,0.35)]"
                    : "border-slate-700 bg-slate-900 text-slate-500"
                }`}
              >
                {isCompleted ? (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <span className="text-current">{step.icon}</span>
                )}
              </div>
              <span
                className={`text-xs font-medium transition-colors duration-300 ${
                  isActive ? "text-violet-400" : isCompleted ? "text-slate-300" : "text-slate-500"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Mobile: compact progress */}
      <div className="flex sm:hidden items-center gap-3">
        <div className="flex gap-1.5">
          {steps.map((step) => (
            <div
              key={step.id}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentStep > step.id
                  ? "w-6 bg-violet-500"
                  : currentStep === step.id
                  ? "w-6 bg-violet-400"
                  : "w-3 bg-slate-700"
              }`}
            />
          ))}
        </div>
        <span className="text-xs text-slate-400">
          Step {currentStep + 1} of {steps.length} —{" "}
          <span className="font-medium text-slate-300">{steps[currentStep].label}</span>
        </span>
      </div>
    </div>
  );
}
