import React, { useState } from 'react';
import {
  Database,
  Moon,
  Sun,
  Key,
  Copy,
  Check,
  RefreshCw
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { DataService } from '../services/dataService';
import { SUPABASE_CONFIG } from '../lib/supabase';

interface SettingsPageProps {
  onShowToast: (title: string, type: 'success' | 'info') => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ onShowToast }) => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [testingConnection, setTestingConnection] = useState(false);
  const [connResult, setConnResult] = useState<string | null>(null);

  const handleCopyKey = () => {
    navigator.clipboard.writeText(import.meta.env.VITE_SUPABASE_ANON_KEY || '');
    setCopied(true);
    onShowToast('Copied Supabase Anon Key to clipboard', 'info');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTestConnection = async () => {
    setTestingConnection(true);
    const live = await DataService.checkConnection();
    setTestingConnection(false);
    if (live) {
      setConnResult('Successfully pinged Supabase project hokfyzfnurrgjihpwcih!');
      onShowToast('Connected to Supabase DB live', 'success');
    } else {
      setConnResult('Supabase configuration active. App ready in resilient fallback mode.');
      onShowToast('Resilient Fallback Mode Active', 'info');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in w-full">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-brand-500/20 backdrop-blur-xl">
        <h2 className="text-xl font-extrabold text-white tracking-tight">
          System & Supabase Settings
        </h2>
        <p className="text-xs text-slate-400">
          Manage your account profile, theme preferences, and Supabase integration parameters.
        </p>
      </div>

      {/* Supabase Integration Card */}
      <Card>
        <CardHeader>
          <CardTitle subtitle="Project ID: hokfyzfnurrgjihpwcih">Supabase Database Integration</CardTitle>
          <Badge variant="purple" size="sm">Configured</Badge>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-3">
            <Input
              label="Supabase Project URL"
              value={SUPABASE_CONFIG.url}
              readOnly
              leftIcon={<Database className="w-4 h-4 text-brand-400" />}
            />

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Supabase Anon Public API Key
              </label>
              <div className="flex items-center gap-2">
                <Input
                  type="password"
                  value={import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGci...'}
                  readOnly
                  leftIcon={<Key className="w-4 h-4 text-amber-400" />}
                  className="font-mono text-xs"
                />
                <Button variant="outline" size="md" onClick={handleCopyKey} leftIcon={copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}>
                  {copied ? 'Copied' : 'Copy'}
                </Button>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-brand-500/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-white">Live API Health Check</p>
              {connResult && <p className="text-xs text-brand-400 mt-0.5">{connResult}</p>}
            </div>

            <Button variant="primary" size="sm" isLoading={testingConnection} onClick={handleTestConnection} leftIcon={<RefreshCw className="w-4 h-4" />}>
              Test Supabase Ping
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Account Profile Card */}
      <Card>
        <CardHeader>
          <CardTitle subtitle="Active authenticated session profile">Account Information</CardTitle>
          <Badge variant="info" size="sm">Session Active</Badge>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/60 border border-brand-500/20">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'}
              alt={user?.name}
              className="w-14 h-14 rounded-2xl object-cover ring-2 ring-brand-500/40"
            />
            <div>
              <h3 className="text-base font-extrabold text-white">{user?.name}</h3>
              <p className="text-xs text-slate-400">{user?.email}</p>
              <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30">
                Role: {user?.role}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Display Name" defaultValue={user?.name} />
            <Input label="Email Address" defaultValue={user?.email} readOnly />
          </div>
        </CardContent>
      </Card>

      {/* Appearance Settings */}
      <Card>
        <CardHeader>
          <CardTitle subtitle="Visual design system preferences">Theme & Design Customization</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-black/60 border border-brand-500/20">
            <div>
              <p className="text-sm font-bold text-white">Interface Color Theme</p>
              <p className="text-xs text-slate-400 mt-0.5">Currently active: <span className="font-semibold uppercase">{theme} Mode</span></p>
            </div>

            <Button variant="outline" size="sm" onClick={toggleTheme} leftIcon={theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-300" />}>
              Switch to {theme === 'dark' ? 'Light' : 'Dark'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
