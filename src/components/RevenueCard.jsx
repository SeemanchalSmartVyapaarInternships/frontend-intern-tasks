import React, { useState } from 'react';
import { DollarSign, ArrowUpRight, TrendingUp, Info } from 'lucide-react';

export default function RevenueCard() {
  const [showBreakdown, setShowBreakdown] = useState(false);

  const breakdownData = [
    { name: 'SaaS Subscriptions', amount: '$14,240', pct: 60, color: 'bg-brand-primary' },
    { name: 'Consulting Services', amount: '$7,120', pct: 30, color: 'bg-brand-secondary' },
    { name: 'Priority Support', amount: '$2,374', pct: 10, color: 'bg-brand-accent' },
  ];

  return (
    <div 
      className="flex flex-col h-full justify-between p-6 bg-card-light dark:bg-card-dark border border-card-border-light dark:border-card-border-dark rounded-3xl transition-all duration-300 hover:shadow-xl hover:border-brand-primary/30 dark:hover:border-brand-primary/30 group relative overflow-hidden"
      onMouseEnter={() => setShowBreakdown(true)}
      onMouseLeave={() => setShowBreakdown(false)}
    >
      {/* Background soft gradient for glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/15 transition-colors duration-300 pointer-events-none"></div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Net Revenue</span>
          <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-xl">
            <DollarSign className="w-4 h-4" />
          </div>
        </div>

        {/* Animated content transition based on state */}
        <div className="relative min-h-[96px] flex flex-col justify-center">
          <div className={`transition-all duration-300 ${showBreakdown ? 'opacity-0 scale-95 pointer-events-none absolute' : 'opacity-100 scale-100'}`}>
            <h4 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">$23,734</h4>
            <div className="flex items-center gap-1.5 mt-2">
              <span className="text-xs font-semibold text-emerald-500 flex items-center bg-emerald-500/10 px-2 py-0.5 rounded-full">
                <TrendingUp className="w-3 h-3 mr-0.5" /> +14.2%
              </span>
              <span className="text-[11px] text-slate-400">vs last month</span>
            </div>
          </div>

          <div className={`transition-all duration-300 space-y-2.5 ${showBreakdown ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none absolute w-full'}`}>
            {breakdownData.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-slate-500 dark:text-slate-400 truncate pr-2">{item.name}</span>
                  <span className="text-slate-800 dark:text-slate-200 font-semibold">{item.amount}</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                    style={{ width: showBreakdown ? `${item.pct}%` : '0%' }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500 mt-4 border-t border-slate-100 dark:border-slate-800 pt-3 z-10">
        <span className="flex items-center gap-1">
          <Info className="w-3.5 h-3.5" />
          <span>{showBreakdown ? 'Allocation' : 'Hover for breakdown'}</span>
        </span>
        <button 
          onClick={() => setShowBreakdown(!showBreakdown)}
          className="text-brand-primary font-medium hover:underline flex items-center gap-0.5"
        >
          {showBreakdown ? 'Summary' : 'Details'}
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
