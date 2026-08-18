import React, { useState } from 'react';
import { Orbit, Mail, Lock, Eye, EyeOff, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

interface LoginProps {
  onSwitchToSignup: () => void;
}

export const Login: React.FC<LoginProps> = ({ onSwitchToSignup }) => {
  const { login, demoLogin } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in both email and password.');
      return;
    }
    setError('');
    setIsLoading(true);

    const res = await login(email, password);
    setIsLoading(false);

    if (!res.success) {
      setError(res.error || 'Invalid credentials.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-950 text-slate-100 selection:bg-brand-500 selection:text-white blackhole-bg relative overflow-hidden">
      {/* Background Cosmic Particle Glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-brand-600/20 blur-3xl animate-pulse" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-cyan-500/20 blur-3xl" />

      {/* Left Column - Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 z-10">
        <div className="w-full max-w-md space-y-8 animate-fade-in p-8 rounded-3xl bg-slate-900/80 backdrop-blur-2xl border border-brand-500/30 shadow-glow-blackhole">
          {/* Logo Brand - SEZ_BOARD */}
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-2xl bg-black border border-brand-500/60 flex items-center justify-center text-white shadow-glow-singularity overflow-hidden">
              <Orbit className="w-6 h-6 text-brand-400 animate-spin-slow" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-white flex items-center gap-1">
                SEZ_<span className="text-brand-400">BOARD</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30">v2.0</span>
              </span>
              <p className="text-xs text-slate-400 font-medium">Supabase Enterprise Console</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Singularity Access</h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">Sign in with Supabase or launch instant 1-click demo mode.</p>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-medium">
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              placeholder="keshav.gupta@nova.io"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Mail className="w-4 h-4" />}
            />

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              leftIcon={<Lock className="w-4 h-4" />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-slate-200 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
            />

            <Button type="submit" variant="primary" size="lg" className="w-full shadow-glow-blackhole" isLoading={isLoading} rightIcon={<ArrowRight className="w-4 h-4" />}>
              Enter SEZ_BOARD Console
            </Button>
          </form>

          {/* Quick Demo Login Option */}
          <div className="pt-4 border-t border-brand-500/20 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-brand-300 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Instant Demo Entrance
              </span>
              <span className="text-[10px] text-emerald-400 font-medium">No credentials required</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => demoLogin('Admin')}
                className="w-full justify-start text-xs bg-black/80 border border-brand-500/30 hover:border-brand-400"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-brand-400" /> Keshav (Admin)
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => demoLogin('Developer')}
                className="w-full justify-start text-xs bg-black/80 border border-cyan-500/30 hover:border-cyan-400"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Demo Developer
              </Button>
            </div>
          </div>

          <p className="text-center text-xs text-slate-400">
            Don't have an account?{' '}
            <button onClick={onSwitchToSignup} className="text-brand-400 font-bold hover:underline">
              Create account
            </button>
          </p>
        </div>
      </div>

      {/* Right Column - Visual Showcase */}
      <div className="hidden lg:flex flex-1 relative bg-black/90 p-12 items-center justify-center overflow-hidden border-l border-brand-500/20">
        <div className="relative z-10 max-w-lg space-y-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-cyan-400" /> Accretion Disk Analytics
          </div>

          <h1 className="text-4xl font-black text-white tracking-tight leading-tight">
            SEZ_BOARD Gravitational SaaS Intelligence
          </h1>

          <p className="text-sm text-slate-300 leading-relaxed">
            Manage your users, cloud infrastructure projects, real-time revenue transactions, and analytical insights with a sleek Black Hole cosmic aesthetic.
          </p>
        </div>
      </div>
    </div>
  );
};
