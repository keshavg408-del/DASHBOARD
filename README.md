# Nova Admin - Full-Stack Modern SaaS Dashboard

Nova Admin is a high-performance, production-ready SaaS full-stack administration and analytics dashboard built with **React 18**, **TypeScript**, **Tailwind CSS**, **Recharts**, and **Supabase**. Executive user profile configured for **Keshav Gupta** (`keshav.gupta@nova.io`).

---

## Features Overview

### 1. Supabase Authentication
- **Email & Password Authentication**: Full Supabase authentication pipeline.
- **Login & Signup Pages**: Modern split-screen authentication UI with form validation.
- **Instant Demo Access**: 1-click Quick Demo login buttons (Admin, Developer, Manager roles).
- **Protected Dashboard Routes**: Prevents unauthorized access to dashboard modules.
- **User Profile Menu**: Dropdown menu with avatar, email, role badge, settings link, and logout.

### 2. Dashboard Overview
- **Metric Summary Cards**: Total Users, Total Revenue, Active Projects, Completed Orders with growth badges and micro-trends.
- **Interactive Revenue Chart**: Area chart with multi-metric overlays (Revenue vs Expenses).
- **Live System Activity Feed**: Audit stream logging payments, user role changes, and project updates.
- **Latest Users Table**: Recently registered members with status indicators and locations.

### 3. Advanced Analytics Section
- **Dynamic Timeframe Filters**: Toggle dataset views (7D, 30D, 90D, 1Y).
- **User Growth Trend Chart**: Area chart tracking registered user onboarding.
- **Revenue & Expense Bar Chart**: Side-by-side bar visualizer comparing income vs cost.
- **Monthly Order Velocity Chart**: Volume trend chart.
- **Category Distribution Donut Chart**: Donut chart breaking down product domains (Web, Mobile, Cloud, AI/ML, Design Systems).

### 4. Full CRUD Data Management
- **Dedicated Modules**: Users Page, Projects Page, Orders Page.
- **Create**: Add new user accounts, new project initiatives, and revenue transactions.
- **Read & Search**: Real-time fuzzy search by keyword, email, title, or invoice.
- **Filter**: Filter by Role, Category, Status, or Plan tier.
- **Update**: Edit existing record details via responsive modals.
- **Delete**: Confirmation modals to safely delete items.
- **Pagination**: Server-style pagination controls (Page size, Next/Prev, Page X of Y).
- **Data Export**: Export any module dataset directly to CSV format.

### 5. Layout & Navigation
- **Collapsible Sidebar**: Compact icon view vs expanded text view with active indicators.
- **Responsive Mobile Drawer**: Backdrop-masked drawer for small viewports.
- **Global Command Menu (`Cmd + K`)**: Keyboard shortcut palette for instant tab navigation.
- **Notification Drawer**: Slide-over notification panel with mark-all-read and clear feed features.
- **Theme Switcher**: Smooth dark/light mode toggle with persistent local storage state.

---

## Supabase Database Setup

### Credentials
- **Project ID**: `hokfyzfnurrgjihpwcih`
- **Supabase URL**: `https://hokfyzfnurrgjihpwcih.supabase.co`
- **Anon Key**: Configured in `.env`

---

## Local Installation & Run

1. Clone or open the project directory:
   ```bash
   cd C:\Users\kesha\.gemini\antigravity\scratch\nova-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start Development Server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.
