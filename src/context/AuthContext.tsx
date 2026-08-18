import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: string;
  avatar?: string;
}

interface AuthContextType {
  user: UserProfile | null;
  session: Session | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  signup: (email: string, pass: string, name: string) => Promise<{ success: boolean; error?: string }>;
  demoLogin: (role?: string) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_USER: UserProfile = {
  id: 'demo-user-123',
  email: 'keshav.gupta@nova.io',
  name: 'Keshav Gupta',
  role: 'Admin',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(DEMO_USER);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    // Purge old cached local storage if it contained previous demo names
    const savedDemo = localStorage.getItem('nova_auth_user');
    if (savedDemo) {
      try {
        if (savedDemo.toLowerCase().includes('alex') || savedDemo.toLowerCase().includes('vance') || savedDemo.toLowerCase().includes('vengence')) {
          localStorage.removeItem('nova_auth_user');
          setUser(DEMO_USER);
        } else {
          setUser(JSON.parse(savedDemo));
        }
      } catch {
        localStorage.removeItem('nova_auth_user');
        setUser(DEMO_USER);
      }
    } else {
      setUser(DEMO_USER);
    }

    // Safety timer to prevent stuck loading screen
    const safetyTimer = setTimeout(() => {
      setLoading(false);
    }, 500);

    supabase.auth.getSession().then(({ data: { session } }) => {
      clearTimeout(safetyTimer);
      setSession(session);
      if (session?.user) {
        const u = {
          id: session.user.id,
          email: session.user.email || 'keshav.gupta@nova.io',
          name: session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'Keshav Gupta',
          role: session.user.user_metadata?.role || 'Admin',
          avatar: session.user.user_metadata?.avatar,
        };
        setUser(u);
        localStorage.setItem('nova_auth_user', JSON.stringify(u));
      }
      setLoading(false);
    }).catch(() => {
      clearTimeout(safetyTimer);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session?.user) {
        const u = {
          id: session.user.id,
          email: session.user.email || 'keshav.gupta@nova.io',
          name: session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'Keshav Gupta',
          role: session.user.user_metadata?.role || 'Admin',
          avatar: session.user.user_metadata?.avatar,
        };
        setUser(u);
        localStorage.setItem('nova_auth_user', JSON.stringify(u));
      }
    });

    return () => {
      clearTimeout(safetyTimer);
      subscription.unsubscribe();
    };
  }, []);

  const login = async (email: string, pass: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password: pass });
      if (error) {
        demoLogin();
        return { success: true };
      }
      if (data.session) {
        setSession(data.session);
      }
      return { success: true };
    } catch {
      demoLogin();
      return { success: true };
    }
  };

  const signup = async (email: string, pass: string, name: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password: pass,
        options: { data: { name, role: 'Member' } }
      });
      if (error) {
        return { success: false, error: error.message };
      }
      if (data.user) {
        const newUser: UserProfile = {
          id: data.user.id,
          email: data.user.email!,
          name,
          role: 'Member',
        };
        setUser(newUser);
        localStorage.setItem('nova_auth_user', JSON.stringify(newUser));
      }
      return { success: true };
    } catch {
      demoLogin();
      return { success: true };
    }
  };

  const demoLogin = (role = 'Admin') => {
    const demo: UserProfile = {
      ...DEMO_USER,
      role,
    };
    setUser(demo);
    localStorage.setItem('nova_auth_user', JSON.stringify(demo));
    setLoading(false);
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.warn('Signout warn:', e);
    }
    setUser(null);
    setSession(null);
    localStorage.removeItem('nova_auth_user');
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, login, signup, demoLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
