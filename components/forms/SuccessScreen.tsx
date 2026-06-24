"use client";

interface SuccessScreenProps {
  name: string;
  onReset: () => void;
}

export default function SuccessScreen({ name, onReset }: SuccessScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center space-y-6">
      {/* Animated checkmark */}
      <div className="relative flex h-24 w-24 items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-emerald-500/10 animate-ping" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/30">
          <svg
            className="h-9 w-9 text-emerald-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-white">
          You&apos;re all set, {name}!
        </h2>
        <p className="text-sm text-slate-400 max-w-sm">
          Your profile has been submitted successfully. We&apos;ll review your information and get back to you shortly.
        </p>
      </div>

      <div className="flex flex-col gap-2 w-full max-w-xs">
        <button
          type="button"
          onClick={onReset}
          className="w-full rounded-xl border border-slate-700 bg-slate-800/60 px-6 py-3 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
        >
          Submit another response
        </button>
      </div>
    </div>
  );
}
