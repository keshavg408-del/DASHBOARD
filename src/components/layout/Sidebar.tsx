import React from 'react';
import {
  LayoutDashboard,
  BarChart3,
  Users,
  FolderKanban,
  Receipt,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Sparkles,
  Orbit,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export type NavTab = 'dashboard' | 'analytics' | 'users' | 'projects' | 'orders' | 'reports' | 'settings';

interface SidebarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}) => {
  const { user, logout } = useAuth();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, badge: 'Pro' },
    { id: 'users', label: 'Users', icon: Users, badge: null },
    { id: 'projects', label: 'Projects', icon: FolderKanban, badge: null },
    { id: 'orders', label: 'Orders', icon: Receipt, badge: 'New' },
    { id: 'reports', label: 'Reports', icon: FileText, badge: null },
    { id: 'settings', label: 'Settings', icon: Settings, badge: null },
  ];

  const handleSelect = (tab: NavTab) => {
    setActiveTab(tab);
    setMobileOpen(false);
  };

  const displayName = user?.name || 'Keshav Gupta';
  const displayEmail = user?.email || 'keshav.gupta@nova.io';

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-md lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Container - W-80 (320px) */}
      <aside
        className={`
          fixed top-0 bottom-0 left-0 z-40 flex flex-col
          bg-slate-950/95 backdrop-blur-2xl border-r border-brand-500/20
          transition-all duration-300 ease-in-out shadow-2xl
          ${collapsed ? 'w-20' : 'w-80'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Brand Header - MAIN SAAS DASHBOARD */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-brand-500/15 py-4 shrink-0">
          <div className="flex items-center gap-4 overflow-hidden">
            {/* Spinning Black Hole Singularity Icon */}
            <div className="relative w-11 h-11 rounded-2xl bg-black border border-brand-500/60 flex items-center justify-center text-white shadow-glow-blackhole shrink-0 overflow-hidden group">
              <Orbit className="w-6 h-6 text-brand-400 animate-spin-slow" />
            </div>

            {!collapsed && (
              <div className="flex flex-col">
                <span className="text-base font-black tracking-tight text-white flex items-center gap-1.5">
                  MAIN SAAS <span className="text-brand-400">DASHBOARD</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30">v2.0</span>
                </span>
                <span className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase">SEZ_BOARD Console</span>
              </div>
            )}
          </div>

          {/* Desktop Collapse Toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex p-2 rounded-xl text-slate-400 hover:text-white hover:bg-brand-500/10 transition-colors"
            title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 py-6 px-5 space-y-2.5 overflow-y-auto overflow-x-hidden">
          {!collapsed && (
            <p className="px-3 text-[11px] font-extrabold uppercase tracking-widest text-brand-400/80 mb-3">
              Navigation Modules
            </p>
          )}

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id as NavTab)}
                className={`
                  w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-sm transition-all duration-200 group relative
                  ${isActive
                    ? 'bg-brand-500/15 text-white border border-brand-500/40 shadow-glow-blackhole font-extrabold'
                    : 'text-slate-400 hover:text-white hover:bg-brand-500/10 hover:border-brand-500/20 border border-transparent font-semibold'
                  }
                `}
                title={collapsed ? item.label : undefined}
              >
                <Icon className={`w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-110 ${isActive ? 'text-brand-400' : ''}`} />
                
                {!collapsed && <span className="truncate text-sm">{item.label}</span>}

                {!collapsed && item.badge && (
                  <span className={`ml-auto text-xs font-extrabold px-3 py-0.5 rounded-full ${
                    item.badge === 'Pro' 
                      ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30' 
                      : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                  }`}>
                    {item.badge}
                  </span>
                )}

                {/* Event Horizon Indicator Line */}
                {isActive && (
                  <span className="absolute left-0 top-3 bottom-3 w-1.5 rounded-r-full bg-gradient-to-b from-brand-400 via-cyan-400 to-pink-500 shadow-glow-singularity" />
                )}
              </button>
            );
          })}
        </div>

        {/* Singularity Info Card (when expanded) */}
        {!collapsed && (
          <div className="mx-5 my-3 p-4 rounded-2xl bg-black/80 border border-brand-500/30 text-white relative overflow-hidden hidden sm:block shadow-glow-singularity shrink-0">
            <div className="flex items-center gap-2 text-xs font-bold text-brand-300 mb-1">
              <Sparkles className="w-4 h-4 text-cyan-400" /> SEZ_BOARD Connected
            </div>
            <p className="text-xs text-slate-300 leading-normal">
              Supabase endpoint <span className="font-mono text-cyan-300 font-semibold">hokfyzfn...</span>
            </p>
          </div>
        )}

        {/* User Footer Profile */}
        <div className="p-4 mx-3 mb-3 rounded-2xl bg-slate-900/80 border border-brand-500/20 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-cyan-500 flex items-center justify-center text-white font-extrabold text-sm ring-2 ring-brand-500/40 shrink-0 shadow-md">
              KG
            </div>
            {!collapsed && (
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-xs font-extrabold text-white truncate leading-tight">{displayName}</span>
                <span className="text-[11px] text-slate-400 truncate leading-tight mt-0.5">{displayEmail}</span>
              </div>
            )}
          </div>

          {!collapsed && (
            <button
              onClick={() => logout()}
              className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors shrink-0"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </aside>
    </>
  );
};
