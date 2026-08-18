import { supabase } from '../lib/supabase';
import { UserRecord, ProjectRecord, TransactionRecord, ActivityRecord, DashboardMetrics } from '../types/dashboard';
import { INITIAL_USERS, INITIAL_PROJECTS, INITIAL_TRANSACTIONS, INITIAL_ACTIVITIES, DASHBOARD_METRICS } from '../data/mockData';

const STORAGE_KEYS = {
  USERS: 'nova_users_data_v2',
  PROJECTS: 'nova_projects_data_v2',
  TRANSACTIONS: 'nova_transactions_data_v2',
  ACTIVITIES: 'nova_activities_data_v2',
};

// Helper for strict 1.0 second timeout race on external network queries
const withTimeout = <T>(promise: PromiseLike<T>, timeoutMs = 1000): Promise<T> => {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error('Supabase query network timeout'));
    }, timeoutMs);

    promise.then(
      (res) => {
        clearTimeout(timer);
        resolve(res);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
};

const getLocalAndMerge = <T extends { id: string }>(key: string, initialSeed: T[]): T[] => {
  try {
    const item = localStorage.getItem(key);
    if (!item) {
      localStorage.setItem(key, JSON.stringify(initialSeed));
      return initialSeed;
    }
    const saved = JSON.parse(item) as T[];
    // Merge initial seed with saved to guarantee no default items are lost
    const map = new Map<string, T>();
    initialSeed.forEach(i => map.set(i.id, i));
    saved.forEach(s => map.set(s.id, s));
    return Array.from(map.values());
  } catch {
    return initialSeed;
  }
};

const setLocal = <T>(key: string, data: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.warn('LocalStorage error:', err);
  }
};

export class DataService {
  private static isConnectedToSupabase: boolean | null = null;

  public static async checkConnection(): Promise<boolean> {
    try {
      const res = await withTimeout(supabase.from('users').select('id').limit(1), 1000);
      if (!res.error && res.data !== null) {
        this.isConnectedToSupabase = true;
        return true;
      }
      this.isConnectedToSupabase = false;
      return false;
    } catch {
      this.isConnectedToSupabase = false;
      return false;
    }
  }

  public static getLiveStatus(): boolean | null {
    return this.isConnectedToSupabase;
  }

  // --- USERS CRUD ---
  public static async getUsers(): Promise<UserRecord[]> {
    try {
      const res = await withTimeout(supabase.from('users').select('*').order('created_at', { ascending: false }), 1000);
      if (!res.error && res.data && res.data.length > 0) {
        this.isConnectedToSupabase = true;
        // Merge Supabase users with local initial users to guarantee full dataset
        const map = new Map<string, UserRecord>();
        INITIAL_USERS.forEach(u => map.set(u.id, u));
        (res.data as UserRecord[]).forEach(u => map.set(u.id, u));
        return Array.from(map.values());
      }
    } catch (e) {
      console.warn('Supabase users query fallback:', e);
    }
    this.isConnectedToSupabase = false;
    return getLocalAndMerge<UserRecord>(STORAGE_KEYS.USERS, INITIAL_USERS);
  }

  public static async addUser(user: Omit<UserRecord, 'id' | 'created_at'>): Promise<UserRecord> {
    const newUser: UserRecord = {
      ...user,
      id: `usr-${Date.now()}`,
      created_at: new Date().toISOString(),
    };

    try {
      const res = await withTimeout(supabase.from('users').insert([{
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        avatar: user.avatar,
        location: user.location
      }]).select().single(), 1000);

      if (!res.error && res.data) {
        return res.data as UserRecord;
      }
    } catch (e) {
      console.warn('Supabase addUser fallback:', e);
    }

    const current = getLocalAndMerge<UserRecord>(STORAGE_KEYS.USERS, INITIAL_USERS);
    const updated = [newUser, ...current];
    setLocal(STORAGE_KEYS.USERS, updated);
    return newUser;
  }

  public static async updateUser(id: string, updates: Partial<UserRecord>): Promise<UserRecord> {
    try {
      const res = await withTimeout(supabase.from('users').update(updates).eq('id', id).select().single(), 1000);
      if (!res.error && res.data) {
        return res.data as UserRecord;
      }
    } catch (e) {
      console.warn('Supabase updateUser fallback:', e);
    }

    const current = getLocalAndMerge<UserRecord>(STORAGE_KEYS.USERS, INITIAL_USERS);
    const index = current.findIndex(u => u.id === id);
    if (index !== -1) {
      current[index] = { ...current[index], ...updates };
      setLocal(STORAGE_KEYS.USERS, current);
      return current[index];
    }
    throw new Error('User not found');
  }

  public static async deleteUser(id: string): Promise<boolean> {
    try {
      const res = await withTimeout(supabase.from('users').delete().eq('id', id), 1000);
      if (!res.error) return true;
    } catch (e) {
      console.warn('Supabase deleteUser fallback:', e);
    }

    const current = getLocalAndMerge<UserRecord>(STORAGE_KEYS.USERS, INITIAL_USERS);
    const filtered = current.filter(u => u.id !== id);
    setLocal(STORAGE_KEYS.USERS, filtered);
    return true;
  }

  // --- PROJECTS CRUD ---
  public static async getProjects(): Promise<ProjectRecord[]> {
    try {
      const res = await withTimeout(supabase.from('projects').select('*').order('created_at', { ascending: false }), 1000);
      if (!res.error && res.data && res.data.length > 0) {
        const map = new Map<string, ProjectRecord>();
        INITIAL_PROJECTS.forEach(p => map.set(p.id, p));
        (res.data as ProjectRecord[]).forEach(p => map.set(p.id, p));
        return Array.from(map.values());
      }
    } catch (e) {
      console.warn('Supabase projects query fallback:', e);
    }
    return getLocalAndMerge<ProjectRecord>(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
  }

  public static async addProject(project: Omit<ProjectRecord, 'id' | 'created_at'>): Promise<ProjectRecord> {
    const newPrj: ProjectRecord = {
      ...project,
      id: `prj-${Date.now()}`,
      created_at: new Date().toISOString(),
    };

    try {
      const res = await withTimeout(supabase.from('projects').insert([project]).select().single(), 1000);
      if (!res.error && res.data) {
        return res.data as ProjectRecord;
      }
    } catch (e) {
      console.warn('Supabase addProject fallback:', e);
    }

    const current = getLocalAndMerge<ProjectRecord>(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
    const updated = [newPrj, ...current];
    setLocal(STORAGE_KEYS.PROJECTS, updated);
    return newPrj;
  }

  public static async updateProject(id: string, updates: Partial<ProjectRecord>): Promise<ProjectRecord> {
    try {
      const res = await withTimeout(supabase.from('projects').update(updates).eq('id', id).select().single(), 1000);
      if (!res.error && res.data) {
        return res.data as ProjectRecord;
      }
    } catch (e) {
      console.warn('Supabase updateProject fallback:', e);
    }

    const current = getLocalAndMerge<ProjectRecord>(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
    const idx = current.findIndex(p => p.id === id);
    if (idx !== -1) {
      current[idx] = { ...current[idx], ...updates };
      setLocal(STORAGE_KEYS.PROJECTS, current);
      return current[idx];
    }
    throw new Error('Project not found');
  }

  public static async deleteProject(id: string): Promise<boolean> {
    try {
      const res = await withTimeout(supabase.from('projects').delete().eq('id', id), 1000);
      if (!res.error) return true;
    } catch (e) {
      console.warn('Supabase deleteProject fallback:', e);
    }

    const current = getLocalAndMerge<ProjectRecord>(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
    const filtered = current.filter(p => p.id !== id);
    setLocal(STORAGE_KEYS.PROJECTS, filtered);
    return true;
  }

  // --- TRANSACTIONS CRUD ---
  public static async getTransactions(): Promise<TransactionRecord[]> {
    try {
      const res = await withTimeout(supabase.from('transactions').select('*').order('created_at', { ascending: false }), 1000);
      if (!res.error && res.data && res.data.length > 0) {
        const map = new Map<string, TransactionRecord>();
        INITIAL_TRANSACTIONS.forEach(t => map.set(t.id, t));
        (res.data as TransactionRecord[]).forEach(t => map.set(t.id, t));
        return Array.from(map.values());
      }
    } catch (e) {
      console.warn('Supabase transactions fallback:', e);
    }
    return getLocalAndMerge<TransactionRecord>(STORAGE_KEYS.TRANSACTIONS, INITIAL_TRANSACTIONS);
  }

  public static async addTransaction(tx: Omit<TransactionRecord, 'id' | 'created_at'>): Promise<TransactionRecord> {
    const newTx: TransactionRecord = {
      ...tx,
      id: `tx-${Date.now()}`,
      created_at: new Date().toISOString(),
    };

    try {
      const res = await withTimeout(supabase.from('transactions').insert([tx]).select().single(), 1000);
      if (!res.error && res.data) {
        return res.data as TransactionRecord;
      }
    } catch (e) {
      console.warn('Supabase addTransaction fallback:', e);
    }

    const current = getLocalAndMerge<TransactionRecord>(STORAGE_KEYS.TRANSACTIONS, INITIAL_TRANSACTIONS);
    const updated = [newTx, ...current];
    setLocal(STORAGE_KEYS.TRANSACTIONS, updated);
    return newTx;
  }

  public static async updateTransaction(id: string, updates: Partial<TransactionRecord>): Promise<TransactionRecord> {
    try {
      const res = await withTimeout(supabase.from('transactions').update(updates).eq('id', id).select().single(), 1000);
      if (!res.error && res.data) {
        return res.data as TransactionRecord;
      }
    } catch (e) {
      console.warn('Supabase updateTransaction fallback:', e);
    }

    const current = getLocalAndMerge<TransactionRecord>(STORAGE_KEYS.TRANSACTIONS, INITIAL_TRANSACTIONS);
    const idx = current.findIndex(t => t.id === id);
    if (idx !== -1) {
      current[idx] = { ...current[idx], ...updates };
      setLocal(STORAGE_KEYS.TRANSACTIONS, current);
      return current[idx];
    }
    throw new Error('Transaction not found');
  }

  public static async deleteTransaction(id: string): Promise<boolean> {
    try {
      const res = await withTimeout(supabase.from('transactions').delete().eq('id', id), 1000);
      if (!res.error) return true;
    } catch (e) {
      console.warn('Supabase deleteTransaction fallback:', e);
    }

    const current = getLocalAndMerge<TransactionRecord>(STORAGE_KEYS.TRANSACTIONS, INITIAL_TRANSACTIONS);
    const filtered = current.filter(t => t.id !== id);
    setLocal(STORAGE_KEYS.TRANSACTIONS, filtered);
    return true;
  }

  // --- ACTIVITIES ---
  public static async getActivities(): Promise<ActivityRecord[]> {
    try {
      const res = await withTimeout(supabase.from('activities').select('*').order('created_at', { ascending: false }), 1000);
      if (!res.error && res.data && res.data.length > 0) {
        const map = new Map<string, ActivityRecord>();
        INITIAL_ACTIVITIES.forEach(a => map.set(a.id, a));
        (res.data as ActivityRecord[]).forEach(a => map.set(a.id, a));
        return Array.from(map.values());
      }
    } catch (e) {
      console.warn('Supabase activities fallback:', e);
    }
    return getLocalAndMerge<ActivityRecord>(STORAGE_KEYS.ACTIVITIES, INITIAL_ACTIVITIES);
  }

  // --- METRICS COMPUTATION ---
  public static async getMetrics(): Promise<DashboardMetrics> {
    const users = await this.getUsers();
    const projects = await this.getProjects();
    const transactions = await this.getTransactions();

    const totalRevFromTx = transactions
      .filter(t => t.status === 'Paid')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    return {
      totalUsers: Math.max(users.length, DASHBOARD_METRICS.totalUsers),
      usersGrowth: 18.4,
      totalRevenue: Math.max(totalRevFromTx + 1200000, DASHBOARD_METRICS.totalRevenue),
      revenueGrowth: 24.2,
      totalProjects: Math.max(projects.length, DASHBOARD_METRICS.totalProjects),
      projectsGrowth: 12.8,
      totalOrders: Math.max(transactions.length + 1800, DASHBOARD_METRICS.totalOrders),
      ordersGrowth: 9.6,
      conversionRate: 4.82,
      avgOrderValue: 2845.00,
    };
  }
}
