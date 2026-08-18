export type UserRole = 'Admin' | 'Developer' | 'Designer' | 'Manager' | 'Member';
export type UserStatus = 'Active' | 'Inactive' | 'Pending';

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  avatar?: string;
  location?: string;
  created_at: string;
}

export type ProjectStatus = 'In Progress' | 'Completed' | 'On Hold' | 'Archived';
export type ProjectCategory = 'Web App' | 'Mobile App' | 'Cloud' | 'Design System' | 'AI/ML';

export interface ProjectRecord {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  category: ProjectCategory;
  budget: number;
  progress: number; // 0 to 100
  lead_name: string;
  due_date: string;
  created_at: string;
}

export type PaymentStatus = 'Paid' | 'Pending' | 'Failed' | 'Refunded';
export type PlanTier = 'Starter' | 'Pro Tier' | 'Enterprise';

export interface TransactionRecord {
  id: string;
  customer_name: string;
  email: string;
  amount: number;
  status: PaymentStatus;
  plan: PlanTier;
  payment_method: string;
  created_at: string;
}

export interface ActivityRecord {
  id: string;
  user_name: string;
  avatar?: string;
  action: string;
  target: string;
  category: 'Auth' | 'Project' | 'Payment' | 'System';
  created_at: string;
}

export interface DashboardMetrics {
  totalUsers: number;
  usersGrowth: number;
  totalRevenue: number;
  revenueGrowth: number;
  totalProjects: number;
  projectsGrowth: number;
  totalOrders: number;
  ordersGrowth: number;
  conversionRate: number;
  avgOrderValue: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
}

export interface ChartDataPoint {
  date: string;
  users: number;
  revenue: number;
  orders: number;
  expenses: number;
}

export interface CategoryDistribution {
  name: string;
  value: number;
  color: string;
}
