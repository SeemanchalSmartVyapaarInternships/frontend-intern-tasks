import React, { useState, useEffect } from 'react';
import { Sun, Moon, Search, Bell, Sparkles, Command } from 'lucide-react';
import AnalyticsCard from './components/AnalyticsCard';
import RevenueCard from './components/RevenueCard';
import NotificationsCard from './components/NotificationsCard';
import ScheduleCard from './components/ScheduleCard';
import ActivityCard from './components/ActivityCard';
import TeamCard from './components/TeamCard';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeUser, setActiveUser] = useState('Deep Mahato');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  // Apply dark mode class to document
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${
      darkMode 
        ? 'bg-bg-dark text-slate-100' 
        : 'bg-bg-light text-slate-800'
    }`}>
      
      {/* Background radial effects */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-brand-primary/5 to-transparent pointer-events-none z-0"></div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10">
        
        {/* Navigation / Header */}
        <header className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-100 dark:border-slate-800/80">
          
          {/* Logo Section */}
          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-primary to-brand-secondary flex items-center justify-center shadow-lg shadow-brand-primary/25">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-lg font-black tracking-tight leading-none mt-0">SmartVyapaar</h1>
              <span className="text-[10px] font-bold text-brand-primary tracking-widest uppercase">Bento OS</span>
            </div>
          </div>

          {/* Interactive Search Bar */}
          <div className={`relative w-full sm:max-w-md transition-all duration-300 ${
            searchFocused ? 'ring-2 ring-brand-primary/50' : ''
          } bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl`}>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search metrics, events, team members..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className="block w-full pl-9 pr-12 py-2.5 bg-transparent text-sm text-slate-900 dark:text-white rounded-2xl focus:outline-none placeholder-slate-400"
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-bold text-slate-400 bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 rounded">
                <Command className="w-2.5 h-2.5" /> K
              </kbd>
            </div>
          </div>

          {/* User Controls & Actions */}
          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
            
            {/* User Profile Selector */}
            <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1.5 rounded-2xl">
              <div className="w-7 h-7 rounded-xl bg-brand-primary flex items-center justify-center text-xs font-bold text-white shadow-sm">
                {activeUser === 'Deep Mahato' ? 'DM' : 'AK'}
              </div>
              <select
                value={activeUser}
                onChange={(e) => setActiveUser(e.target.value)}
                className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none pr-1.5 cursor-pointer"
              >
                <option value="Deep Mahato">Deep (Intern)</option>
                <option value="Ayush Kumar">Ayush (Lead)</option>
              </select>
            </div>

            <div className="flex items-center gap-3">
              {/* Notification bell mock toggle */}
              <button 
                className="p-2.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 rounded-2xl relative transition-all"
                onClick={() => alert("Notification center synchronizing...")}
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-accent animate-ping"></span>
              </button>

              {/* Theme Toggler */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 rounded-2xl transition-all duration-300 transform active:scale-95"
                aria-label="Toggle theme"
              >
                {darkMode ? (
                  <Sun className="w-4 h-4 text-amber-500 animate-spin-slow" />
                ) : (
                  <Moon className="w-4 h-4 text-indigo-500" />
                )}
              </button>
            </div>

          </div>
        </header>

        {/* Dashboard Title Banner */}
        <section className="text-left mb-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Welcome back, {activeUser.split(' ')[0]} 👋
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Here's what is happening with Seemanchal SmartVyapaar consultancy projects today.
          </p>
        </section>

        {/* Bento Grid Layout */}
        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-auto lg:auto-rows-[195px]">
          
          {/* Analytics Overview - 2x2 */}
          <div className="lg:col-span-2 lg:row-span-2 order-1">
            <AnalyticsCard />
          </div>

          {/* Revenue Status - 1x1 */}
          <div className="lg:col-span-1 lg:row-span-1 order-2 md:order-2">
            <RevenueCard />
          </div>

          {/* Notifications / Inbox - 1x1 */}
          <div className="lg:col-span-1 lg:row-span-1 order-3 md:order-3">
            <NotificationsCard />
          </div>

          {/* Schedule / Event Calendar - 1x2 */}
          <div className="lg:col-span-1 lg:row-span-2 order-4 md:order-5 lg:order-4">
            <ScheduleCard />
          </div>

          {/* Live Activity Feed - 1x2 */}
          <div className="lg:col-span-1 lg:row-span-2 order-5 md:order-6 lg:order-5">
            <ActivityCard />
          </div>

          {/* Team Members List - 2x1 */}
          <div className="lg:col-span-2 lg:row-span-1 order-6 md:order-4 lg:order-6">
            <TeamCard />
          </div>

        </main>

        {/* Footer info */}
        <footer className="mt-12 text-center text-xs text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-800/80 pt-6">
          <p>© {new Date().getFullYear()} Seemanchal SmartVyapaar Consultancy. All rights reserved.</p>
          <p className="mt-1 text-[10px] text-slate-400 dark:text-slate-600">Built as part of the Frontend Engineering Internship Program</p>
        </footer>

      </div>
    </div>
  );
}
