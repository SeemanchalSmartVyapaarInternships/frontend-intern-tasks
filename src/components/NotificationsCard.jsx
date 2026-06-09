import React, { useState } from 'react';
import { Bell, BellOff, X, Check, RefreshCw } from 'lucide-react';

const INITIAL_NOTIFICATIONS = [
  { id: 1, title: 'Server spike detected', desc: 'CPU reached 94%', time: '2m ago', unread: true, type: 'alert' },
  { id: 2, title: 'New signup: Ayush', desc: 'Enterprise package', time: '15m ago', unread: true, type: 'user' },
  { id: 3, title: 'Payout complete', desc: '$12,400 to bank', time: '1h ago', unread: false, type: 'payment' },
];

export default function NotificationsCard() {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const unreadCount = notifications.filter(n => n.unread).length;

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const markRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const resetNotifications = () => {
    setNotifications(INITIAL_NOTIFICATIONS);
  };

  return (
    <div className="flex flex-col h-full justify-between p-6 bg-card-light dark:bg-card-dark border border-card-border-light dark:border-card-border-dark rounded-3xl transition-all duration-300 hover:shadow-xl hover:border-brand-primary/30 dark:hover:border-brand-primary/30 group relative">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Inbox</span>
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 text-[10px] font-bold bg-brand-accent text-white rounded-full animate-pulse">
                {unreadCount} new
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button 
                onClick={markAllRead} 
                className="text-[11px] text-brand-primary hover:underline font-medium transition-all"
                title="Mark all as read"
              >
                Mark all read
              </button>
            )}
            {notifications.length === 0 && (
              <button 
                onClick={resetNotifications} 
                className="text-slate-400 hover:text-brand-primary transition-all p-1"
                title="Restore notifications"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-2.5 max-h-[105px] overflow-y-auto pr-1">
          {notifications.length > 0 ? (
            notifications.map((notif) => (
              <div 
                key={notif.id} 
                className={`group/item flex items-start justify-between p-2 rounded-xl border transition-all duration-200 ${
                  notif.unread 
                    ? 'bg-brand-primary/5 border-brand-primary/10 dark:border-brand-primary/20' 
                    : 'bg-slate-50/50 dark:bg-slate-900/50 border-slate-100 dark:border-slate-800'
                }`}
              >
                <div className="flex items-start gap-2 max-w-[82%]">
                  {/* Status Indicator */}
                  {notif.unread && (
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 shrink-0 animate-ping"></span>
                  )}
                  {!notif.unread && (
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 mt-1.5 shrink-0"></span>
                  )}
                  
                  <div className="text-left">
                    <p className={`text-xs font-bold truncate leading-tight ${notif.unread ? 'text-slate-800 dark:text-slate-200' : 'text-slate-500 dark:text-slate-400'}`}>
                      {notif.title}
                    </p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 truncate">
                      {notif.desc}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 opacity-0 group-hover/item:opacity-100 transition-opacity">
                  {notif.unread && (
                    <button 
                      onClick={() => markRead(notif.id)}
                      className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded text-emerald-500"
                      title="Mark as read"
                    >
                      <Check className="w-3 h-3" />
                    </button>
                  )}
                  <button 
                    onClick={() => deleteNotification(notif.id)}
                    className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded text-slate-400 hover:text-brand-accent"
                    title="Dismiss"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-4 text-center">
              <BellOff className="w-6 h-6 text-slate-300 dark:text-slate-700 mb-1" />
              <span className="text-xs text-slate-400 dark:text-slate-500">Inbox is empty</span>
            </div>
          )}
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex justify-between items-center text-xs text-slate-400 dark:text-slate-500 mt-3 border-t border-slate-100 dark:border-slate-800 pt-3">
        <span className="flex items-center gap-1">
          <Bell className="w-3.5 h-3.5 text-brand-primary" />
          <span>Updates stream</span>
        </span>
        <span className="text-[10px] bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded-md text-slate-400">
          Auto-syncing
        </span>
      </div>
    </div>
  );
}
