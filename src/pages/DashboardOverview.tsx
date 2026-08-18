import React, { useEffect, useState } from 'react';
import {
  Users,
  IndianRupee,
  FolderKanban,
  Receipt,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Sparkles,
  Clock,
  ExternalLink,
  Plus,
  Calendar,
  Filter
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { CardSkeleton, TableSkeleton } from '../components/ui/Skeleton';
import { DataService } from '../services/dataService';
import { UserRecord, ActivityRecord, DashboardMetrics } from '../types/dashboard';
import { DASHBOARD_METRICS, INITIAL_USERS, INITIAL_ACTIVITIES } from '../data/mockData';
import { NavTab } from '../components/layout/Sidebar';
import { TimeframePreset, DateRange, getMetricsForTimeframe } from '../utils/dateRange';

interface DashboardOverviewProps {
  onNavigate: (tab: NavTab) => void;
  onShowToast: (title: string, type: 'success' | 'info') => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ onNavigate, onShowToast }) => {
  const [rawMetrics, setRawMetrics] = useState<DashboardMetrics>(DASHBOARD_METRICS);
  const [users, setUsers] = useState<UserRecord[]>(INITIAL_USERS);
  const [activities, setActivities] = useState<ActivityRecord[]>(INITIAL_ACTIVITIES);
  const [loading, setLoading] = useState(false);

  // Timeframe & Custom Date Range State
  const [timeframe, setTimeframe] = useState<TimeframePreset>('30D');
  const [customRange, setCustomRange] = useState<DateRange>({ startDate: '2026-08-01', endDate: '2026-08-16' });
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [tempStart, setTempStart] = useState('2026-08-01');
  const [tempEnd, setTempEnd] = useState('2026-08-16');

  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      try {
        const m = await DataService.getMetrics();
        const u = await DataService.getUsers();
        const a = await DataService.getActivities();
        if (isMounted) {
          setRawMetrics(m);
          setUsers(u);
          setActivities(a);
        }
      } catch (err) {
        console.warn('Overview load error:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    loadData();
    return () => { isMounted = false; };
  }, []);

  const { metrics, chartData, label: timeframeLabel } = getMetricsForTimeframe(timeframe, rawMetrics, customRange);

  const handleApplyCustomRange = (e: React.FormEvent) => {
    e.preventDefault();
    setCustomRange({ startDate: tempStart, endDate: tempEnd });
    setTimeframe('CUSTOM');
    setIsCustomModalOpen(false);
    onShowToast(`Applied Custom Date Range: ${tempStart} to ${tempEnd}`, 'success');
  };

  const handlePresetSelect = (preset: TimeframePreset) => {
    if (preset === 'CUSTOM') {
      setIsCustomModalOpen(true);
    } else {
      setTimeframe(preset);
      onShowToast(`Switched range to ${preset}`, 'info');
    }
  };

  if (loading || !metrics) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
        <CardSkeleton />
        <TableSkeleton rows={5} />
      </div>
    );
  }

  const metricCards = [
    {
      title: 'Total Users',
      value: metrics.totalUsers.toLocaleString(),
      growth: `+${metrics.usersGrowth}%`,
      isPositive: true,
      icon: Users,
      color: 'text-brand-400',
      bgColor: 'bg-brand-500/10',
      tab: 'users' as NavTab,
    },
    {
      title: 'Total Revenue',
      value: `₹${metrics.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      growth: `+${metrics.revenueGrowth}%`,
      isPositive: true,
      icon: IndianRupee,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
      tab: 'orders' as NavTab,
    },
    {
      title: 'Active Projects',
      value: metrics.totalProjects.toString(),
      growth: `+${metrics.projectsGrowth}%`,
      isPositive: true,
      icon: FolderKanban,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
      tab: 'projects' as NavTab,
    },
    {
      title: 'Completed Orders',
      value: metrics.totalOrders.toLocaleString(),
      growth: `+${metrics.ordersGrowth}%`,
      isPositive: true,
      icon: Receipt,
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10',
      tab: 'orders' as NavTab,
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in w-full">
      {/* Top Controls: Welcome Hero + Date Range Picker Selector Bar */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-brand-500/30 flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative overflow-hidden backdrop-blur-xl shadow-glow-blackhole">
        <div className="space-y-1.5 z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/15 border border-brand-500/30 text-brand-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> SEZ_BOARD Executive Console
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            System Revenue is <span className="text-emerald-400 font-extrabold">+₹{metrics.totalRevenue.toLocaleString()}</span> ({timeframeLabel})
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Real-time analytics connected with Supabase Database. All endpoints operational ({users.length} active members synced).
          </p>
        </div>

        {/* Date Range Selector Pill Controls */}
        <div className="flex flex-wrap items-center gap-2 z-10 bg-black/80 p-1.5 rounded-2xl border border-brand-500/30">
          {(['7D', '30D', '90D', '1Y', 'ALL'] as TimeframePreset[]).map((tf) => (
            <button
              key={tf}
              onClick={() => handlePresetSelect(tf)}
              className={`
                px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all duration-200
                ${timeframe === tf
                  ? 'bg-brand-500 text-white shadow-glow-blackhole'
                  : 'text-slate-400 hover:text-white hover:bg-brand-500/10'
                }
              `}
            >
              {tf}
            </button>
          ))}

          <button
            onClick={() => handlePresetSelect('CUSTOM')}
            className={`
              flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all duration-200 border
              ${timeframe === 'CUSTOM'
                ? 'bg-brand-500 text-white border-brand-400 shadow-glow-blackhole'
                : 'bg-black/40 text-cyan-400 border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-500/10'
              }
            `}
          >
            <Calendar className="w-3.5 h-3.5" />
            {timeframe === 'CUSTOM' ? customRange.startDate.slice(5) + ' ~ ' + customRange.endDate.slice(5) : 'Custom Range'}
          </button>
        </div>
      </div>

      {/* Metric Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        {metricCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <Card key={i} hoverEffect onClick={() => onNavigate(card.tab)} className="relative group w-full">
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{card.title}</span>
                  <div className={`p-2.5 rounded-xl ${card.bgColor} ${card.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="flex items-baseline justify-between">
                  <h3 className="text-2xl font-extrabold text-white tracking-tight">{card.value}</h3>
                  <Badge variant={card.isPositive ? 'success' : 'error'} size="sm">
                    {card.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {card.growth}
                  </Badge>
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 border-t border-brand-500/15">
                  <span>{timeframeLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-brand-400" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Chart + Recent Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
        {/* Revenue & Growth Interactive Chart (2 cols) */}
        <Card className="lg:col-span-2 w-full">
          <CardHeader>
            <CardTitle subtitle={`Revenue inflows vs expenses for ${timeframeLabel}`}>
              Revenue Performance Overview ({timeframe})
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => onNavigate('analytics')} rightIcon={<ExternalLink className="w-3.5 h-3.5" />}>
              Deep Dive
            </Button>
          </CardHeader>

          <CardContent>
            <div className="h-72 w-full pt-2 min-h-[280px]">
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#070a14',
                      borderColor: '#334155',
                      borderRadius: '0.75rem',
                      color: '#f8fafc',
                      fontSize: '12px',
                    }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" name="Revenue (₹)" />
                  <Area type="monotone" dataKey="expenses" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorExpenses)" name="Expenses (₹)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity Section (1 col) */}
        <Card className="w-full">
          <CardHeader>
            <CardTitle subtitle="Real-time audit log stream">Recent System Activity</CardTitle>
            <Badge variant="purple" size="sm" dot>Live Feed</Badge>
          </CardHeader>

          <CardContent className="space-y-4 max-h-[320px] overflow-y-auto pr-1">
            {activities.map((act) => (
              <div key={act.id} className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-brand-500/10 transition-colors">
                <img
                  src={act.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'}
                  alt={act.user_name}
                  className="w-8 h-8 rounded-lg object-cover ring-1 ring-brand-500/30 shrink-0 mt-0.5"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-200 leading-snug">
                    <span className="font-bold text-white">{act.user_name}</span>{' '}
                    <span className="text-slate-400">{act.action}</span>{' '}
                    <span className="font-semibold text-brand-400">{act.target}</span>
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {new Date(act.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.2 rounded bg-brand-500/10 text-brand-300">
                      {act.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Registered Users Table Section - All Fetched Users */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle subtitle="Registered team members synced from database">User Directory ({users.length} Total)</CardTitle>
          <Button variant="outline" size="sm" onClick={() => onNavigate('users')}>
            Manage Directory ({users.length})
          </Button>
        </CardHeader>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-brand-500/15 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50/50 dark:bg-slate-950/50">
                <th className="py-3 px-6">User</th>
                <th className="py-3 px-6">Role</th>
                <th className="py-3 px-6">Status</th>
                <th className="py-3 px-6">Location</th>
                <th className="py-3 px-6 text-right">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-brand-500/10 text-xs">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-brand-500/10 transition-colors">
                  <td className="py-3.5 px-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={u.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'}
                        alt={u.name}
                        className="w-8 h-8 rounded-lg object-cover ring-1 ring-brand-500/30"
                      />
                      <div>
                        <p className="font-semibold text-white">{u.name}</p>
                        <p className="text-[11px] text-slate-400">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-6">
                    <Badge variant={u.role === 'Admin' ? 'purple' : 'neutral'} size="sm">
                      {u.role}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-6">
                    <Badge
                      variant={u.status === 'Active' ? 'success' : u.status === 'Pending' ? 'warning' : 'error'}
                      size="sm"
                      dot
                    >
                      {u.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-6 text-slate-400 font-medium">{u.location || 'Remote'}</td>
                  <td className="py-3.5 px-6 text-right text-slate-400 font-mono text-[11px]">
                    {new Date(u.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Custom Date Range Picker Modal */}
      <Modal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        title="Select Custom Date Range"
        subtitle="Choose custom start and end dates to filter dashboard analytics"
      >
        <form onSubmit={handleApplyCustomRange} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Start Date"
              type="date"
              value={tempStart}
              onChange={(e) => setTempStart(e.target.value)}
              required
            />

            <Input
              label="End Date"
              type="date"
              value={tempEnd}
              onChange={(e) => setTempEnd(e.target.value)}
              required
            />
          </div>

          <div className="p-3.5 rounded-xl bg-brand-500/10 border border-brand-500/30 text-xs text-slate-300">
            <p className="font-bold text-brand-300 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-cyan-400" /> Dynamic Analytics Recalculation
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Selecting custom date boundaries will dynamically compute daily trends, revenue aggregates (₹), and order metrics for the exact date range specified.
            </p>
          </div>

          <div className="pt-3 flex items-center justify-end gap-2 border-t border-brand-500/15">
            <Button type="button" variant="ghost" onClick={() => setIsCustomModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" leftIcon={<Calendar className="w-4 h-4" />}>
              Apply Custom Range
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
