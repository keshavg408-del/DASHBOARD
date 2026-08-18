import React, { useState } from 'react';
import {
  PieChart as PieIcon,
  Sparkles,
  ShieldCheck,
  Zap,
  Target,
  Calendar,
  Filter
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { CATEGORY_DISTRIBUTION, DASHBOARD_METRICS } from '../data/mockData';
import { TimeframePreset, DateRange, getMetricsForTimeframe } from '../utils/dateRange';

export const Analytics: React.FC = () => {
  const [timeframe, setTimeframe] = useState<TimeframePreset>('30D');
  const [customRange, setCustomRange] = useState<DateRange>({ startDate: '2026-08-01', endDate: '2026-08-16' });
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [tempStart, setTempStart] = useState('2026-08-01');
  const [tempEnd, setTempEnd] = useState('2026-08-16');

  const { metrics, chartData, label: timeframeLabel } = getMetricsForTimeframe(timeframe, DASHBOARD_METRICS, customRange);

  const handleApplyCustomRange = (e: React.FormEvent) => {
    e.preventDefault();
    setCustomRange({ startDate: tempStart, endDate: tempEnd });
    setTimeframe('CUSTOM');
    setIsCustomModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in w-full">
      {/* Top Header & Timeframe Selector Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900/80 border border-brand-500/20 backdrop-blur-xl">
        <div>
          <div className="flex items-center gap-2 text-brand-400 font-bold text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-cyan-400" /> Intelligence Suite
          </div>
          <h2 className="text-xl font-black text-white tracking-tight">
            Financial & User Analytics (₹ INR - {timeframeLabel})
          </h2>
        </div>

        {/* Timeframe Buttons & Custom Range Trigger */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-black/80 border border-brand-500/30">
          {(['7D', '30D', '90D', '1Y', 'ALL'] as TimeframePreset[]).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`
                px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200
                ${timeframe === tf
                  ? 'bg-brand-600 text-white shadow-glow-blackhole'
                  : 'text-slate-400 hover:text-white'
                }
              `}
            >
              {tf}
            </button>
          ))}

          <button
            onClick={() => setIsCustomModalOpen(true)}
            className={`
              flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 border
              ${timeframe === 'CUSTOM'
                ? 'bg-brand-600 text-white border-brand-400 shadow-glow-blackhole'
                : 'bg-black/40 text-cyan-400 border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-500/10'
              }
            `}
          >
            <Calendar className="w-3.5 h-3.5" />
            {timeframe === 'CUSTOM' ? `${customRange.startDate.slice(5)} - ${customRange.endDate.slice(5)}` : 'Custom'}
          </button>
        </div>
      </div>

      {/* Grid: User Growth Area Chart & Revenue Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
        {/* 1. User Growth Chart */}
        <Card className="w-full">
          <CardHeader>
            <CardTitle subtitle={`User onboarding trajectory for ${timeframeLabel}`}>
              User Growth Trend
            </CardTitle>
            <Badge variant="purple" size="sm">+{metrics.usersGrowth}% MoM</Badge>
          </CardHeader>

          <CardContent>
            <div className="h-72 w-full pt-2 min-h-[280px]">
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="userGrowthGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.0} />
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
                  <Area
                    type="monotone"
                    dataKey="users"
                    stroke="#8b5cf6"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#userGrowthGrad)"
                    name="Registered Users"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 2. Revenue Analytics Chart */}
        <Card className="w-full">
          <CardHeader>
            <CardTitle subtitle={`Revenue inflows vs operating cost breakdown for ${timeframeLabel}`}>
              Revenue & Expense Analytics (₹ INR)
            </CardTitle>
            <Badge variant="success" size="sm">Margin 68%</Badge>
          </CardHeader>

          <CardContent>
            <div className="h-72 w-full pt-2 min-h-[280px]">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
                  <Bar dataKey="revenue" fill="#10b981" radius={[6, 6, 0, 0]} name="Gross Revenue (₹)" />
                  <Bar dataKey="expenses" fill="#06b6d4" radius={[6, 6, 0, 0]} name="Expenses (₹)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Grid: Monthly Performance & Category Distribution Pie/Donut Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
        {/* 3. Monthly Performance Chart (2 cols) */}
        <Card className="lg:col-span-2 w-full">
          <CardHeader>
            <CardTitle subtitle="Completed order velocity and transaction volumes">
              Monthly Performance & Order Velocity
            </CardTitle>
            <Badge variant="info" size="sm">Volume Active</Badge>
          </CardHeader>

          <CardContent>
            <div className="h-72 w-full pt-2 min-h-[280px]">
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="orderGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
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
                  <Area
                    type="monotone"
                    dataKey="orders"
                    stroke="#f59e0b"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#orderGrad)"
                    name="Completed Orders"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 4. Category Distribution Pie/Donut Chart (1 col) */}
        <Card className="w-full">
          <CardHeader>
            <CardTitle subtitle="Product domain allocation">
              Category Distribution
            </CardTitle>
            <PieIcon className="w-5 h-5 text-brand-400" />
          </CardHeader>

          <CardContent className="flex flex-col items-center">
            <div className="h-56 w-full min-h-[220px]">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={CATEGORY_DISTRIBUTION}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {CATEGORY_DISTRIBUTION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#070a14',
                      borderColor: '#334155',
                      borderRadius: '0.75rem',
                      color: '#f8fafc',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend Breakdown */}
            <div className="w-full space-y-2 pt-2 border-t border-brand-500/15">
              {CATEGORY_DISTRIBUTION.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-slate-300 font-medium">{item.name}</span>
                  </div>
                  <span className="font-mono font-bold text-white">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Strategic Insights Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
        <div className="p-4 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-start gap-3">
          <Zap className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-brand-300">Conversion Rate Surge</h4>
            <p className="text-[11px] text-slate-300 mt-0.5">Average checkout conversion increased to 4.82% following design system 2.0 deployment.</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-start gap-3">
          <Target className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-cyan-300">Enterprise ARR Forecast</h4>
            <p className="text-[11px] text-slate-300 mt-0.5">Quarterly recurring revenue projected to cross ₹1.62 Cr with current enterprise tier subscriptions.</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-emerald-300">Database Optimization</h4>
            <p className="text-[11px] text-slate-300 mt-0.5">Supabase query latencies averaged 14ms across all analytical aggregation endpoints.</p>
          </div>
        </div>
      </div>

      {/* Custom Date Range Picker Modal */}
      <Modal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        title="Analytics Custom Date Range"
        subtitle="Filter analytics metrics between custom start and end dates"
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
              <Filter className="w-3.5 h-3.5 text-cyan-400" /> Filter Analytics Range
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Applies dynamic date boundaries across User Growth Area Charts, Revenue Bar Charts (₹), and Order Velocity trends.
            </p>
          </div>

          <div className="pt-3 flex items-center justify-end gap-2 border-t border-brand-500/15">
            <Button type="button" variant="ghost" onClick={() => setIsCustomModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" leftIcon={<Calendar className="w-4 h-4" />}>
              Apply Range
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
