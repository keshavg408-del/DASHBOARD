import React, { useState } from 'react';
import { Zap, Mail, Lock, User as UserIcon, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

interface SignupProps {
  onSwitchToLogin: () => void;
}

export const Signup: React.FC<SignupProps> = ({ onSwitchToLogin }) => {
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError('All fields are required.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    setIsLoading(true);

    const res = await signup(email, password, name);
    setIsLoading(false);

    if (!res.success) {
      setError(res.error || 'Signup failed.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-950 text-slate-100 selection:bg-brand-500 selection:text-white blackhole-bg">
      <div className="w-full max-w-md space-y-8 bg-slate-900/80 border border-brand-500/30 p-8 rounded-3xl backdrop-blur-xl shadow-glow-blackhole animate-fade-in">
        {/* Logo Brand */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-600 via-brand-500 to-cyan-400 flex items-center justify-center text-white shadow-xl shadow-brand-500/30">
            <Zap className="w-6 h-6 fill-current" />
          </div>
          <div>
            <span className="text-xl font-black tracking-tight text-white">
              NOVA <span className="text-brand-500 font-bold text-xs uppercase px-1.5 py-0.5 rounded bg-brand-500/10 ml-1">SaaS</span>
            </span>
            <p className="text-xs text-slate-400 font-medium">Create your Account</p>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Join Nova Console</h2>
          <p className="text-xs text-slate-400 mt-1">Get started with full-stack analytics and project management.</p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full Name"
            type="text"
            placeholder="Keshav Gupta"
            value={name}
            onChange={(e) => setName(e.target.value)}
            leftIcon={<UserIcon className="w-4 h-4" />}
          />

          <Input
            label="Work Email"
            type="email"
            placeholder="keshav.gupta@nova.io"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            leftIcon={<Mail className="w-4 h-4" />}
          />

          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Min. 6 characters"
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
            Create Nova Account
          </Button>
        </form>

        <p className="text-center text-xs text-slate-400">
          Already have an account?{' '}
          <button onClick={onSwitchToLogin} className="text-brand-400 font-bold hover:underline">
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
};
