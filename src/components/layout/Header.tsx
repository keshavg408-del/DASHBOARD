import React, { useState } from 'react';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Menu,
  Command,
  Database,
  User,
  Settings,
  LogOut,
  ChevronDown,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { NavTab } from './Sidebar';
import { DataService } from '../../services/dataService';

interface HeaderProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  onOpenCommand: () => void;
  onToggleNotifications: () => void;
  unreadCount: number;
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenCommand,
  onToggleNotifications,
  unreadCount,
  onOpenMobileMenu,
}) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [profileOpen, setProfileOpen] = useState(false);
  const isLiveSupabase = DataService.getLiveStatus();

  const displayName = user?.name || 'Keshav Gupta';
  const displayEmail = user?.email || 'keshav.gupta@nova.io';

  const tabTitles: Record<NavTab, { title: string; subtitle: string }> = {
    dashboard: { title: 'Dashboard Overview', subtitle: 'Real-time performance metrics and business metrics' },
    analytics: { title: 'Advanced Analytics', subtitle: 'In-depth growth analysis, financial distributions and user metrics' },
    users: { title: 'User Directory', subtitle: 'Manage member accounts, permissions, roles and status' },
    projects: { title: 'Project Management', subtitle: 'Track team deliverables, budget allocations and sprint progress' },
    orders: { title: 'Orders & Financials', subtitle: 'Review revenue transactions, invoices and customer tier subscriptions' },
    reports: { title: 'Executive Reports', subtitle: 'Automated insights, CSV exports and audit readiness logs' },
    settings: { title: 'System Settings', subtitle: 'Manage environment variables, Supabase connection and theme UI' },
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-slate-950/80 backdrop-blur-xl border-b border-brand-500/15 px-4 sm:px-6 flex items-center justify-between gap-4">
      {/* Left: Mobile Menu Trigger + Breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-brand-500/10 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-base sm:text-lg font-extrabold text-white tracking-tight leading-tight">
            {tabTitles[activeTab]?.title}
          </h1>
          <p className="text-[11px] text-slate-400 hidden md:block">
            {tabTitles[activeTab]?.subtitle}
          </p>
        </div>
      </div>

      {/* Right: Search, Connection Badge, Notifications, Theme, Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Global Command Search Bar */}
        <button
          onClick={onOpenCommand}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/60 border border-brand-500/20 text-slate-400 hover:text-white hover:border-brand-500/40 transition-all text-xs w-44 md:w-64"
        >
          <Search className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Search or type cmd...</span>
          <kbd className="ml-auto inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-brand-500/20 text-[10px] font-mono text-brand-300">
            <Command className="w-2.5 h-2.5" /> K
          </kbd>
        </button>

        {/* Supabase Connection Pill */}
        <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border bg-black/60 border-brand-500/30">
          <Database className="w-3.5 h-3.5 text-brand-400" />
          <span className="text-slate-300">Supabase</span>
          {isLiveSupabase ? (
            <span className="inline-flex items-center gap-1 text-emerald-400 font-bold">
              <CheckCircle2 className="w-3 h-3" /> Live
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-amber-400 font-bold" title="Fallback Mode Active">
              <AlertTriangle className="w-3 h-3" /> Ready
            </span>
          )}
        </div>

        {/* Notifications Icon Button */}
        <button
          onClick={onToggleNotifications}
          className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-brand-500/10 transition-colors"
          title="Notifications"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-500 ring-2 ring-black animate-pulse" />
          )}
        </button>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-brand-500/10 transition-colors"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-300" />}
        </button>

        <div className="h-6 w-px bg-brand-500/20 mx-1 hidden sm:block" />

        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2.5 p-1.5 rounded-xl hover:bg-brand-500/10 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-cyan-500 flex items-center justify-center text-white font-extrabold text-xs ring-2 ring-brand-500/40 shrink-0">
              KG
            </div>
            <span className="text-xs font-bold text-slate-200 hidden md:block">{displayName}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden md:block" />
          </button>

          {/* Profile Menu Popup */}
          {profileOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
              <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-slate-900 border border-brand-500/30 shadow-2xl z-50 p-2 animate-slide-up backdrop-blur-2xl">
                <div className="p-3 border-b border-brand-500/20">
                  <p className="text-xs font-extrabold text-white">{displayName}</p>
                  <p className="text-[11px] text-slate-400 truncate">{displayEmail}</p>
                  <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30">
                    Role: {user?.role || 'Admin'}
                  </span>
                </div>

                <div className="py-1 space-y-0.5">
                  <button
                    onClick={() => { setActiveTab('settings'); setProfileOpen(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-brand-500/10 rounded-xl transition-colors"
                  >
                    <User className="w-4 h-4 text-slate-400" /> Account Profile
                  </button>
                  <button
                    onClick={() => { setActiveTab('settings'); setProfileOpen(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-brand-500/10 rounded-xl transition-colors"
                  >
                    <Settings className="w-4 h-4 text-slate-400" /> Settings & Supabase
                  </button>
                </div>

                <div className="pt-1 border-t border-brand-500/20">
                  <button
                    onClick={() => { setProfileOpen(false); logout(); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
                  >
                    <LogOut className="w-4 h-4 text-rose-400" /> Sign Out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
