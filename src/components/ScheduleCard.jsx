import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Plus, X, Tag } from 'lucide-react';

const INITIAL_EVENTS = [
  { id: 1, date: 9, time: '10:00 AM', title: 'Sprint Standup', category: 'Team', desc: 'Sync-up on Bento dashboard tasks.' },
  { id: 2, date: 9, time: '02:30 PM', title: 'Design Review', category: 'UI/UX', desc: 'Figma mock review with Client.' },
  { id: 3, date: 10, time: '11:00 AM', title: 'Client Pitch', category: 'Business', desc: 'Present smart vyapaar solution.' },
  { id: 4, date: 12, time: '04:00 PM', title: 'Code Refactor', category: 'Dev', desc: 'Optimize render cycles and lazy load CSS.' },
  { id: 5, date: 15, time: '01:00 PM', title: 'Weekly Sync', category: 'Team', desc: 'Overall internship progress review.' },
];

export default function ScheduleCard() {
  const [selectedDate, setSelectedDate] = useState(9); // Default June 9
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isAddingReminder, setIsAddingReminder] = useState(false);
  
  // Quick Form State
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('12:00 PM');
  const [newCategory, setNewCategory] = useState('Dev');
  const [newDesc, setNewDesc] = useState('');

  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);
  const startOffset = 0; // June 1, 2026 starts on Monday. Offset is 0 if Mon is column 1.

  // Filter events by selected date
  const selectedEvents = events.filter(e => e.date === selectedDate);

  const addReminder = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newEv = {
      id: Date.now(),
      date: selectedDate,
      time: newTime,
      title: newTitle,
      category: newCategory,
      desc: newDesc || 'No details provided.',
    };

    setEvents([...events, newEv]);
    setNewTitle('');
    setNewDesc('');
    setIsAddingReminder(false);
  };

  const getCategoryColor = (cat) => {
    switch (cat.toLowerCase()) {
      case 'team': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'ui/ux': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'business': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      default: return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    }
  };

  return (
    <div className="flex flex-col h-full justify-between p-6 bg-card-light dark:bg-card-dark border border-card-border-light dark:border-card-border-dark rounded-3xl transition-all duration-300 hover:shadow-xl hover:border-brand-primary/30 dark:hover:border-brand-primary/30 group relative">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Schedule</span>
          </div>
          <span className="text-xs font-semibold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-900 px-2.5 py-1 rounded-lg">
            June 2026
          </span>
        </div>

        {/* Mini Calendar Grid (7 columns) */}
        <div className="mb-4">
          <div className="grid grid-cols-7 gap-1 text-[10px] font-medium text-slate-400 mb-1 text-center">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => (
              <div key={idx}>{day}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {daysInMonth.map((day) => {
              const hasEvents = events.some(e => e.date === day);
              const isSelected = selectedDate === day;
              return (
                <button
                  key={day}
                  onClick={() => { setSelectedDate(day); setIsAddingReminder(false); }}
                  className={`relative h-7 text-xs font-medium rounded-lg flex items-center justify-center transition-all ${
                    isSelected
                      ? 'bg-brand-primary text-white font-bold shadow-md shadow-brand-primary/25'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {day}
                  {hasEvents && !isSelected && (
                    <span className="absolute bottom-1 w-1 h-1 rounded-full bg-brand-primary/70"></span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Event List for selected date */}
        <div className="border-t border-slate-100 dark:border-slate-800 pt-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-300">
              Events for June {selectedDate}
            </span>
            <button
              onClick={() => setIsAddingReminder(true)}
              className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 text-brand-primary rounded-lg transition-all"
              title="Add event/reminder"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
            {selectedEvents.length > 0 ? (
              selectedEvents.map(ev => (
                <div
                  key={ev.id}
                  onClick={() => setSelectedEvent(ev)}
                  className="flex items-center justify-between p-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900/50 dark:hover:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-xl cursor-pointer transition-all hover:translate-x-0.5 duration-200"
                >
                  <div className="flex items-center gap-2 max-w-[70%]">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <div className="text-left">
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate leading-tight">
                        {ev.title}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{ev.time}</p>
                    </div>
                  </div>
                  <span className={`text-[9px] font-semibold px-2 py-0.5 border rounded-full shrink-0 ${getCategoryColor(ev.category)}`}>
                    {ev.category}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-4">
                <p className="text-xs text-slate-400 dark:text-slate-500">No events scheduled</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex justify-between items-center text-xs text-slate-400 dark:text-slate-500 mt-4 border-t border-slate-100 dark:border-slate-800 pt-3">
        <span className="flex items-center gap-1">
          <CalendarIcon className="w-3.5 h-3.5 text-brand-primary" />
          <span>{events.length} total events</span>
        </span>
        <button
          onClick={() => setSelectedDate(9)}
          className="text-[10px] text-slate-400 hover:text-brand-primary"
        >
          Go to today
        </button>
      </div>

      {/* Event Details Modlet/Popup */}
      {selectedEvent && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-30 rounded-3xl flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 p-5 rounded-2xl w-full max-w-[90%] shadow-2xl relative animate-scaleUp">
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4.5 h-4.5" />
            </button>
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-[10px] font-bold px-2.5 py-0.5 border rounded-full ${getCategoryColor(selectedEvent.category)}`}>
                {selectedEvent.category}
              </span>
              <span className="text-[11px] text-slate-400 font-medium">June {selectedEvent.date}, 2026</span>
            </div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">{selectedEvent.title}</h4>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-3">
              <Clock className="w-3.5 h-3.5" />
              <span>{selectedEvent.time}</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed text-left">
              {selectedEvent.desc}
            </p>
          </div>
        </div>
      )}

      {/* Quick Add Reminder Modal */}
      {isAddingReminder && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-30 rounded-3xl flex items-center justify-center p-4">
          <form 
            onSubmit={addReminder}
            className="bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 p-5 rounded-2xl w-full max-w-[90%] shadow-2xl relative text-left"
          >
            <button
              type="button"
              onClick={() => setIsAddingReminder(false)}
              className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4.5 h-4.5" />
            </button>
            <h4 className="text-sm font-bold text-slate-950 dark:text-white mb-3">Add Reminder - June {selectedDate}</h4>
            
            <div className="space-y-3.5">
              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Code Sync"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1.5 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Time</label>
                  <input
                    type="text"
                    required
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1.5 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2 py-1.5 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-primary"
                  >
                    <option value="Team">Team</option>
                    <option value="UI/UX">UI/UX</option>
                    <option value="Business">Business</option>
                    <option value="Dev">Dev</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Description</label>
                <textarea
                  placeholder="Additional details..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  rows="2"
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1.5 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-primary resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-4 w-full bg-brand-primary text-white font-bold py-2 rounded-xl text-xs hover:bg-brand-primary/95 transition-all shadow-md shadow-brand-primary/20"
            >
              Add Event
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
