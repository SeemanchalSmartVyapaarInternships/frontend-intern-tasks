import React, { useState } from 'react';
import { Users, Mail, MessageSquare, ExternalLink, X } from 'lucide-react';

const TEAM_MEMBERS = [
  { id: 1, name: 'Ayush Kumar', role: 'Lead Frontend Dev', status: 'online', initials: 'AK', color: 'bg-indigo-500', email: 'ayush@example.com', bio: 'Architecting design systems and client modules.' },
  { id: 2, name: 'Deep Mahato', role: 'Frontend Intern', status: 'online', initials: 'DM', color: 'bg-purple-500', email: 'deep@example.com', bio: 'Building Bento Dashboard and state modules.' },
  { id: 3, name: 'Saurav Raj', role: 'UI/UX Designer', status: 'offline', initials: 'SR', color: 'bg-rose-500', email: 'saurav@example.com', bio: 'Creating layouts and harmonized interfaces.' },
  { id: 4, name: 'Vishal Singh', role: 'Full Stack Engineer', status: 'online', initials: 'VS', color: 'bg-cyan-500', email: 'vishal@example.com', bio: 'Managing state servers and REST database links.' },
  { id: 5, name: 'Rishu Raj', role: 'Product Manager', status: 'offline', initials: 'RR', color: 'bg-amber-500', email: 'rishu@example.com', bio: 'Coordinating schedules and milestone validations.' },
];

export default function TeamCard() {
  const [selectedMember, setSelectedMember] = useState(null);
  const [mockActionText, setMockActionText] = useState('');

  const triggerMockAction = (type, memberName) => {
    const verb = type === 'slack' ? 'Slack message' : 'email draft';
    setMockActionText(`Opening ${verb} to ${memberName}...`);
    setTimeout(() => {
      setMockActionText('');
    }, 2500);
  };

  return (
    <div className="flex flex-col h-full justify-between p-6 bg-card-light dark:bg-card-dark border border-card-border-light dark:border-card-border-dark rounded-3xl transition-all duration-300 hover:shadow-xl hover:border-brand-primary/30 dark:hover:border-brand-primary/30 group relative">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Team Activity</span>
          </div>
          <span className="text-xs font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            3 Online
          </span>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5 mt-2">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              onClick={() => setSelectedMember(member)}
              className="flex flex-col items-center p-3 rounded-2xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-900/40 dark:hover:bg-slate-900 border border-slate-100 dark:border-slate-800/80 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 relative group/member"
            >
              {/* Profile Ring with Status */}
              <div className="relative">
                <div className={`w-11 h-11 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-sm transition-transform duration-200 group-hover/member:scale-105 ${member.color}`}>
                  {member.initials}
                </div>
                <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white dark:border-card-dark ${
                  member.status === 'online' ? 'bg-emerald-500' : 'bg-slate-400'
                }`}></span>
              </div>

              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-2 truncate w-full text-center">
                {member.name.split(' ')[0]}
              </span>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 truncate w-full text-center">
                {member.role}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex justify-between items-center text-xs text-slate-400 dark:text-slate-500 mt-4 border-t border-slate-100 dark:border-slate-800 pt-3">
        <span className="flex items-center gap-1">
          <Users className="w-3.5 h-3.5 text-brand-primary" />
          <span>Click member to contact</span>
        </span>
        <span className="text-[10px] bg-slate-100 dark:bg-slate-900 px-2.5 py-0.5 rounded-md text-slate-400">
          Sync: 1m ago
        </span>
      </div>

      {/* Profile Detail Modlet Overlay */}
      {selectedMember && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-30 rounded-3xl flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 p-5 rounded-2xl w-full max-w-[90%] shadow-2xl relative text-left">
            <button
              onClick={() => { setSelectedMember(null); setMockActionText(''); }}
              className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            {/* Profile Header */}
            <div className="flex items-center gap-3.5 mb-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-sm ${selectedMember.color}`}>
                {selectedMember.initials}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-sm font-bold text-slate-950 dark:text-white leading-none">{selectedMember.name}</h4>
                  <span className={`w-2 h-2 rounded-full ${selectedMember.status === 'online' ? 'bg-emerald-500' : 'bg-slate-400'}`}></span>
                </div>
                <span className="text-xs text-slate-400 mt-1 block">{selectedMember.role}</span>
              </div>
            </div>

            {/* Bio */}
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              {selectedMember.bio}
            </p>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => triggerMockAction('email', selectedMember.name)}
                className="flex-1 flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 py-2 rounded-xl text-xs font-semibold transition-all"
              >
                <Mail className="w-3.5 h-3.5" /> Email
              </button>
              <button
                onClick={() => triggerMockAction('slack', selectedMember.name)}
                className="flex-1 flex items-center justify-center gap-1.5 bg-brand-primary text-white py-2 rounded-xl text-xs font-semibold transition-all hover:bg-brand-primary/95 shadow-md shadow-brand-primary/20"
              >
                <MessageSquare className="w-3.5 h-3.5" /> Slack
              </button>
            </div>

            {/* Mock Action Notification */}
            {mockActionText && (
              <div className="text-[10px] text-brand-primary font-medium mt-3 text-center animate-pulse">
                {mockActionText}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
