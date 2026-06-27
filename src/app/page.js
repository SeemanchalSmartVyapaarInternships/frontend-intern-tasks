import React from 'react';
import MultiStepForm from '@/components/forms/MultiStepForm';
import { Sparkles, Code2, ShieldAlert } from 'lucide-react';

export const metadata = {
  title: 'Smart Application Form | SSC Internship',
  description: 'Submit your frontend developer intern profile using our smart, multi-step validation form.',
};

export default function Home() {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between bg-[#030014] text-white overflow-x-hidden selection:bg-purple-500/30 selection:text-purple-200">
      
      {/* Background Ambient Glowing Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-violet-600/10 to-fuchsia-600/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-1/3 -translate-x-1/2 w-[350px] h-[350px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none z-0" />
      
      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none z-0" />

      {/* Header */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 text-white font-bold shadow-[0_0_15px_rgba(139,92,246,0.4)]">
            S
          </div>
          <div>
            <span className="font-extrabold text-sm tracking-widest text-white block leading-none">SSC</span>
            <span className="text-[10px] text-zinc-400 font-semibold tracking-wider uppercase">SmartVyapaar</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.02] border border-white/5 text-[11px] sm:text-xs text-zinc-400 font-medium">
          <Code2 className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span>Frontend Intern Program</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-6 py-12 flex flex-col items-center justify-center">
        {/* Banner Headers */}
        <div className="text-center max-w-xl mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Smart Profile Builder
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-400">
            Developer Application
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Configure your technical expertise, skills, and experience in our validated application engine.
          </p>
        </div>

        {/* Form Container */}
        <div className="w-full flex justify-center items-center">
          <MultiStepForm />
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/5 text-xs text-zinc-500 font-medium">
        <div>
          © {new Date().getFullYear()} Seemanchal SmartVyapaar Consultancy. All rights reserved.
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-zinc-300 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-zinc-300 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-zinc-300 transition-colors">Support</a>
        </div>
      </footer>

    </div>
  );
}
