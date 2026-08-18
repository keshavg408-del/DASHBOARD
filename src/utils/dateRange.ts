import { ChartDataPoint, DashboardMetrics } from '../types/dashboard';
import { ANALYTICS_TIMEFRAME_DATA } from '../data/mockData';

export type TimeframePreset = '7D' | '30D' | '90D' | '1Y' | 'ALL' | 'CUSTOM';

export interface DateRange {
  startDate: string;
  endDate: string;
}

export const getMetricsForTimeframe = (
  preset: TimeframePreset,
  baseMetrics: DashboardMetrics,
  customRange?: DateRange
): { metrics: DashboardMetrics; chartData: ChartDataPoint[]; label: string } => {
  if (preset === '7D') {
    return {
      metrics: {
        ...baseMetrics,
        totalRevenue: 1935000,
        totalUsers: 14890,
        totalOrders: 624,
        revenueGrowth: 18.2,
      },
      chartData: ANALYTICS_TIMEFRAME_DATA['7D'],
      label: 'Last 7 Days',
    };
  }

  if (preset === '30D') {
    return {
      metrics: baseMetrics,
      chartData: ANALYTICS_TIMEFRAME_DATA['30D'],
      label: 'Last 30 Days',
    };
  }

  if (preset === '90D') {
    return {
      metrics: {
        ...baseMetrics,
        totalRevenue: 24300000,
        totalUsers: 14890,
        totalOrders: 8150,
        revenueGrowth: 32.4,
      },
      chartData: ANALYTICS_TIMEFRAME_DATA['90D'],
      label: 'Last 90 Days',
    };
  }

  if (preset === '1Y') {
    return {
      metrics: {
        ...baseMetrics,
        totalRevenue: 89000000,
        totalUsers: 55000,
        totalOrders: 30600,
        revenueGrowth: 48.6,
      },
      chartData: ANALYTICS_TIMEFRAME_DATA['1Y'],
      label: 'Past Year (12 Months)',
    };
  }

  if (preset === 'ALL') {
    return {
      metrics: {
        ...baseMetrics,
        totalRevenue: 142000000,
        totalUsers: 84000,
        totalOrders: 49000,
        revenueGrowth: 64.2,
      },
      chartData: [
        { date: '2024 Q1', users: 4000, revenue: 8000000, orders: 2200, expenses: 2600000 },
        { date: '2024 Q3', users: 12000, revenue: 18000000, orders: 5400, expenses: 5200000 },
        { date: '2025 Q1', users: 28000, revenue: 39000000, orders: 12000, expenses: 11000000 },
        { date: '2025 Q3', users: 45000, revenue: 64000000, orders: 21000, expenses: 18000000 },
        { date: '2026 Q1', users: 68000, revenue: 102000000, orders: 36000, expenses: 29000000 },
        { date: '2026 Q3', users: 84000, revenue: 142000000, orders: 49000, expenses: 38000000 },
      ],
      label: 'All Time History',
    };
  }

  // CUSTOM RANGE
  const start = customRange?.startDate || '2026-08-01';
  const end = customRange?.endDate || '2026-08-16';

  const d1 = new Date(start);
  const d2 = new Date(end);
  const diffDays = Math.max(1, Math.round(Math.abs(d2.getTime() - d1.getTime()) / (1000 * 3600 * 24))) + 1;

  const pointsCount = Math.min(Math.max(diffDays, 4), 10);
  const chartData: ChartDataPoint[] = [];

  let accumulatedRev = 0;
  let accumulatedOrders = 0;

  for (let i = 0; i < pointsCount; i++) {
    const timeProgress = pointsCount > 1 ? i / (pointsCount - 1) : 0;
    const pointDate = new Date(d1.getTime() + timeProgress * (d2.getTime() - d1.getTime()));
    const dateStr = pointDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    
    const baseVal = 150000 + Math.sin(i * 1.2) * 50000 + (i * 20000);
    const rev = Math.round(baseVal * (diffDays / 7));
    const exp = Math.round(rev * 0.32);
    const usr = Math.round(800 + i * 180 * (diffDays / 10));
    const ord = Math.max(12, Math.round(rev / 2600));

    accumulatedRev += rev;
    accumulatedOrders += ord;

    chartData.push({
      date: dateStr,
      revenue: rev,
      expenses: exp,
      users: usr,
      orders: ord,
    });
  }

  return {
    metrics: {
      ...baseMetrics,
      totalRevenue: Math.max(accumulatedRev, 450000),
      totalOrders: Math.max(accumulatedOrders, 120),
      totalUsers: Math.round(800 + pointsCount * 220),
      revenueGrowth: Number((12 + (diffDays % 12) * 1.5).toFixed(1)),
    },
    chartData,
    label: `${start} to ${end} (${diffDays} Days)`,
  };
};
