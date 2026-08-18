import React, { useEffect, useState } from 'react';
import { Search, LayoutDashboard, BarChart3, Users, FolderKanban, Receipt, FileText, Settings, ArrowRight } from 'lucide-react';
import { NavTab } from './Sidebar';

interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTab: (tab: NavTab) => void;
}

export const CommandMenu: React.FC<CommandMenuProps> = ({
  isOpen,
  onClose,
  onSelectTab,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const commands = [
    { label: 'Go to Dashboard Overview', tab: 'dashboard' as NavTab, icon: LayoutDashboard, category: 'Navigation' },
    { label: 'View Advanced Analytics Charts', tab: 'analytics' as NavTab, icon: BarChart3, category: 'Navigation' },
    { label: 'Manage Users & Permissions', tab: 'users' as NavTab, icon: Users, category: 'Actions' },
    { label: 'Manage Active Projects', tab: 'projects' as NavTab, icon: FolderKanban, category: 'Actions' },
    { label: 'View Revenue & Transactions', tab: 'orders' as NavTab, icon: Receipt, category: 'Finance' },
    { label: 'Generate Executive Reports', tab: 'reports' as NavTab, icon: FileText, category: 'Reports' },
    { label: 'Open Settings & Supabase Info', tab: 'settings' as NavTab, icon: Settings, category: 'System' },
  ];

  const filtered = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleExecute = (tab: NavTab) => {
    onSelectTab(tab);
    onClose();
    setQuery('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-md animate-fade-in" onClick={onClose} />

      <div className="relative w-full max-w-xl bg-slate-900 border border-brand-500/30 rounded-2xl shadow-glow-blackhole z-10 overflow-hidden animate-slide-up">
        {/* Search Input */}
        <div className="flex items-center px-4 border-b border-brand-500/20">
          <Search className="w-5 h-5 text-slate-400 shrink-0 mr-3" />
          <input
            type="text"
            placeholder="Type a command or search module..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full py-4 text-sm bg-transparent text-white placeholder-slate-400 focus:outline-none"
          />
          <kbd className="px-2 py-0.5 rounded bg-brand-500/20 text-[10px] font-mono text-brand-300">
            ESC
          </kbd>
        </div>

        {/* Command List */}
        <div className="p-2 max-h-80 overflow-y-auto space-y-1">
          {filtered.length === 0 ? (
            <p className="p-4 text-center text-xs text-slate-400">No matching commands found.</p>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.tab}
                  onClick={() => handleExecute(item.tab)}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-brand-500/15 transition-colors group text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-black/60 text-brand-400 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">{item.label}</p>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">{item.category}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
