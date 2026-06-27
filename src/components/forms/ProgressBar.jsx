'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { User, Phone, Award, FileCheck2, Check } from 'lucide-react';

const STEPS = [
  { id: 0, label: 'Personal', icon: User },
  { id: 1, label: 'Contact', icon: Phone },
  { id: 2, label: 'Skills', icon: Award },
  { id: 3, label: 'Review', icon: FileCheck2 },
];

export default function ProgressBar({ currentStep, goToStep }) {
  // Percentage of progress:
  // 0 -> 0%
  // 1 -> 33.3%
  // 2 -> 66.6%
  // 3 -> 100%
  const progressPercentage = (currentStep / (STEPS.length - 1)) * 100;

  return (
    <div className="w-full py-4 mb-8">
      {/* Progress Bar Container */}
      <div className="relative flex items-center justify-between w-full max-w-3xl mx-auto px-4">
        {/* Background Track Line */}
        <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-1 bg-white/10 rounded-full z-0" />

        {/* Active Progress Line */}
        <motion.div
          className="absolute left-8 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 rounded-full z-0 origin-left"
          initial={{ width: '0%' }}
          animate={{ width: `calc(${progressPercentage}% - 8px)` }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          style={{ maxWidth: 'calc(100% - 64px)' }}
        />

        {/* Step Nodes */}
        {STEPS.map((step) => {
          const isCompleted = step.id < currentStep;
          const isActive = step.id === currentStep;
          const Icon = step.icon;

          return (
            <button
              key={step.id}
              type="button"
              onClick={() => goToStep && goToStep(step.id)}
              className="relative z-10 flex flex-col items-center focus:outline-none group cursor-pointer"
            >
              {/* Step Circle */}
              <motion.div
                className={`relative flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
                  isCompleted
                    ? 'bg-gradient-to-br from-violet-500 to-purple-500 border-transparent text-white shadow-[0_0_15px_rgba(168,85,247,0.4)] group-hover:shadow-[0_0_20px_rgba(168,85,247,0.6)] group-hover:scale-105'
                    : isActive
                    ? 'bg-zinc-900 border-purple-500 text-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.6)]'
                    : 'bg-zinc-950 border-white/10 text-zinc-500 group-hover:border-zinc-700 group-hover:text-zinc-300 group-hover:scale-105'
                }`}
                animate={{
                  scale: isActive ? 1.15 : 1.0,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                {/* Glow ring for active step */}
                {isActive && (
                  <span className="absolute inset-0 rounded-full border-2 border-purple-400 animate-ping opacity-30" />
                )}

                {isCompleted ? (
                  <Check className="w-5 h-5 stroke-[3px]" />
                ) : (
                  <Icon className="w-5 h-5" />
                )}
              </motion.div>

              {/* Step Label */}
              <span
                className={`absolute top-14 text-xs font-semibold whitespace-nowrap md:text-sm tracking-wide transition-colors duration-300 ${
                  isActive
                    ? 'text-purple-400 font-bold'
                    : isCompleted
                    ? 'text-zinc-300 group-hover:text-purple-300'
                    : 'text-zinc-500 group-hover:text-zinc-400'
                } hidden sm:block`}
              >
                {step.label}
              </span>
              <span
                className={`absolute top-14 text-[10px] font-semibold whitespace-nowrap transition-colors duration-300 ${
                  isActive
                    ? 'text-purple-400 font-bold'
                    : isCompleted
                    ? 'text-zinc-300'
                    : 'text-zinc-500'
                } sm:hidden`}
              >
                {step.id + 1}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
