import React, { useState } from 'react';
import { Activity, GitCommit, Play, GitPullRequest, ShieldCheck } from 'lucide-react';

const ACTIVITY_ITEMS = [
  { id: 1, type: 'commit', user: 'Ayush', text: 'pushed to feature/bento-dashboard', time: '2m ago', avatarColor: 'bg-indigo-500', initials: 'AM', status: 'success' },
  { id: 2, type: 'build', user: 'System', text: 'Build #392 finished successfully', time: '14m ago', avatarColor: 'bg-emerald-500', initials: 'SYS', status: 'success' },
  { id: 3, type: 'commit', user: 'Deep', text: 'committed "feat: add schedule modal"', time: '1h ago', avatarColor: 'bg-purple-500', initials: 'DM', status: 'success' },
  { id: 4, type: 'build', user: 'System', text: 'Build #391 failed (lint errors)', time: '3h ago', avatarColor: 'bg-rose-500', initials: 'SYS', status: 'failed' },
  { id: 5, type: 'pull_request', user: 'Vishal', text: 'opened PR #38: smart-form-refactor', time: '5h ago', avatarColor: 'bg-cyan-500', initials: 'VM', status: 'pending' },
  { id: 6, type: 'security', user: 'Audit', text: 'Vulnerability scan complete: 0 issues', time: '1d ago', avatarColor: 'bg-amber-500', initials: 'AUD', status: 'success' },
];

export default function ActivityCard() {
  const [filter, setFilter] = useState('all');

  const filteredActivities = ACTIVITY_ITEMS.filter(act => {
    if (filter === 'all') return true;
    if (filter === 'builds') return act.type === 'build';
    if (filter === 'commits') return act.type === 'commit';
    return true;
  });

  const getIcon = (type) => {
    switch (type) {
      case 'commit': return <GitCommit className="w-3.5 h-3.5 text-indigo-500" />;
      case 'build': return <Play className="w-3.5 h-3.5 text-emerald-500" />;
      case 'pull_request': return <GitPullRequest className="w-3.5 h-3.5 text-cyan-500" />;
      default: return <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />;
    }
  };

  const getStatusDot = (status) => {
    switch (status) {
      case 'success': return 'bg-emerald-500';
      case 'failed': return 'bg-rose-500';
      default: return 'bg-amber-500';
    }
  };

  return (
    <div className="flex flex-col h-full justify-between p-6 bg-card-light dark:bg-card-dark border border-card-border-light dark:border-card-border-dark rounded-3xl transition-all duration-300 hover:shadow-xl hover:border-brand-primary/30 dark:hover:border-brand-primary/30 group">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Live Activity</span>
          
          {/* Filters */}
          <div className="flex bg-slate-100 dark:bg-slate-900 p-0.5 rounded-lg border border-slate-200 dark:border-slate-800 text-[10px]">
            {['all', 'builds', 'commits'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-2.5 py-0.5 font-medium rounded-md transition-all duration-200 capitalize ${
                  filter === f
                    ? 'bg-white dark:bg-card-dark text-brand-primary shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline List */}
        <div className="relative border-l border-slate-200 dark:border-slate-800 pl-4 space-y-4 max-h-[295px] overflow-y-auto pr-1 text-left">
          {filteredActivities.map((act) => (
            <div key={act.id} className="relative group/timeline transition-all duration-200">
              
              {/* Timeline marker node */}
              <span className="absolute -left-[23.5px] top-1 bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 p-1 rounded-full shadow-sm z-10 group-hover/timeline:border-brand-primary/50 transition-colors">
                {getIcon(act.type)}
              </span>

              <div className="flex items-start gap-2.5">
                {/* Avatar */}
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0 ${act.avatarColor}`}>
                  {act.initials}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      {act.user}
                    </span>
                    <span className="text-[10px] text-slate-400 shrink-0">
                      {act.time}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    {act.text}
                  </p>
                  
                  {/* Status indicator */}
                  <div className="flex items-center gap-1 mt-1">
                    <span className={`w-1.5 h-1.5 rounded-full ${getStatusDot(act.status)}`}></span>
                    <span className="text-[9px] text-slate-400 capitalize">{act.status}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex justify-between items-center text-xs text-slate-400 dark:text-slate-500 mt-4 border-t border-slate-100 dark:border-slate-800 pt-3">
        <span className="flex items-center gap-1">
          <Activity className="w-3.5 h-3.5 text-brand-primary" />
          <span>Real-time stream active</span>
        </span>
        <span className="text-[10px] bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded-md text-slate-400">
          WS Connected
        </span>
      </div>
    </div>
  );
}
