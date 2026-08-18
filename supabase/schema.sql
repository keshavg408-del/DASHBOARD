-- ========================================================
-- NOVA DASHBOARD - SUPABASE DATABASE SCHEMA & SEED DATA
-- Project ID: hokfyzfnurrgjihpwcih
-- Run this SQL in your Supabase SQL Editor to set up tables
-- ========================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. CREATE USERS TABLE
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'Member',
  status TEXT NOT NULL DEFAULT 'Active',
  avatar TEXT,
  location TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. CREATE PROJECTS TABLE
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'In Progress',
  category TEXT NOT NULL DEFAULT 'Web App',
  budget NUMERIC(12, 2) DEFAULT 0.00,
  progress INT DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  lead_name TEXT,
  due_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. CREATE TRANSACTIONS TABLE
CREATE TABLE IF NOT EXISTS public.transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name TEXT NOT NULL,
  email TEXT NOT NULL,
  amount NUMERIC(10, 2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'Paid',
  plan TEXT NOT NULL DEFAULT 'Pro Tier',
  payment_method TEXT NOT NULL DEFAULT 'Credit Card',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. CREATE ACTIVITIES TABLE
CREATE TABLE IF NOT EXISTS public.activities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_name TEXT NOT NULL,
  avatar TEXT,
  action TEXT NOT NULL,
  target TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'System',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. ENABLE ROW LEVEL SECURITY (RLS) & POLICIES
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public Read Users" ON public.users FOR SELECT USING (true);
CREATE POLICY "Public Write Users" ON public.users FOR ALL USING (true);

CREATE POLICY "Public Read Projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Public Write Projects" ON public.projects FOR ALL USING (true);

CREATE POLICY "Public Read Transactions" ON public.transactions FOR SELECT USING (true);
CREATE POLICY "Public Write Transactions" ON public.transactions FOR ALL USING (true);

CREATE POLICY "Public Read Activities" ON public.activities FOR SELECT USING (true);
CREATE POLICY "Public Write Activities" ON public.activities FOR ALL USING (true);

-- 7. SEED DATA DEMONSTRATION
INSERT INTO public.users (id, name, email, role, status, avatar, location, created_at) VALUES
  ('a1111111-1111-1111-1111-111111111111', 'Keshav Gupta', 'keshav.gupta@nova.io', 'Admin', 'Active', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80', 'San Francisco, CA', NOW() - INTERVAL '30 days'),
  ('a2222222-2222-2222-2222-222222222222', 'Elena Rostova', 'elena.r@nova.io', 'Developer', 'Active', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80', 'London, UK', NOW() - INTERVAL '25 days'),
  ('a3333333-3333-3333-3333-333333333333', 'Marcus Sterling', 'm.sterling@nova.io', 'Manager', 'Active', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80', 'New York, NY', NOW() - INTERVAL '20 days'),
  ('a4444444-4444-4444-4444-444444444444', 'Sophia Chen', 'sophia.chen@nova.io', 'Designer', 'Active', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80', 'Toronto, CA', NOW() - INTERVAL '15 days'),
  ('a5555555-5555-5555-5555-555555555555', 'David Kim', 'david.k@nova.io', 'Developer', 'Pending', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80', 'Seoul, KR', NOW() - INTERVAL '10 days'),
  ('a6666666-6666-6666-6666-666666666666', 'Rachel Adams', 'r.adams@nova.io', 'Member', 'Inactive', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=250&q=80', 'Berlin, DE', NOW() - INTERVAL '5 days')
ON CONFLICT (email) DO NOTHING;

INSERT INTO public.projects (id, title, description, status, category, budget, progress, lead_name, due_date, created_at) VALUES
  ('b1111111-1111-1111-1111-111111111111', 'NextGen Design System 2.0', 'Unifying core tokens, UI primitives, and glassmorphic component guidelines.', 'In Progress', 'Design System', 45000.00, 78, 'Sophia Chen', '2026-09-30', NOW() - INTERVAL '20 days'),
  ('b2222222-2222-2222-2222-222222222222', 'Supabase Real-Time Engine Sync', 'Low-latency websocket pipeline for multiplayer workspace state sync.', 'Completed', 'Cloud', 62000.00, 100, 'Keshav Gupta', '2026-08-10', NOW() - INTERVAL '40 days'),
  ('b3333333-3333-3333-3333-333333333333', 'iOS Mobile Dashboard Native', 'SwiftUI implementation of Nova dashboard analytics for executive devices.', 'In Progress', 'Mobile App', 38000.00, 45, 'Elena Rostova', '2026-11-15', NOW() - INTERVAL '12 days'),
  ('b4444444-4444-4444-4444-444444444444', 'AI Copilot Prompt Synthesizer', 'Automated natural language SQL query generator and reporting agent.', 'On Hold', 'AI/ML', 95000.00, 30, 'Marcus Sterling', '2026-12-01', NOW() - INTERVAL '5 days')
ON CONFLICT DO NOTHING;

INSERT INTO public.transactions (id, customer_name, email, amount, status, plan, payment_method, created_at) VALUES
  ('c1111111-1111-1111-1111-111111111111', 'Acme Corp', 'billing@acme.com', 2400.00, 'Paid', 'Enterprise', 'Stripe', NOW() - INTERVAL '2 hours'),
  ('c2222222-2222-2222-2222-222222222222', 'TechFlow Inc', 'finance@techflow.io', 490.00, 'Paid', 'Pro Tier', 'Credit Card', NOW() - INTERVAL '6 hours'),
  ('c3333333-3333-3333-3333-333333333333', 'DevStudio LLC', 'support@devstudio.dev', 190.00, 'Pending', 'Starter', 'PayPal', NOW() - INTERVAL '1 day'),
  ('c4444444-4444-4444-4444-444444444444', 'Apex Systems', 'accounts@apex.com', 4900.00, 'Paid', 'Enterprise', 'Bank Wire', NOW() - INTERVAL '2 days'),
  ('c5555555-5555-5555-5555-555555555555', 'Nexus Interactive', 'hello@nexus.co', 490.00, 'Failed', 'Pro Tier', 'Credit Card', NOW() - INTERVAL '3 days')
ON CONFLICT DO NOTHING;

INSERT INTO public.activities (id, user_name, avatar, action, target, category, created_at) VALUES
  ('d1111111-1111-1111-1111-111111111111', 'Keshav Gupta', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80', 'created project', 'NextGen Design System 2.0', 'Project', NOW() - INTERVAL '15 mins'),
  ('d2222222-2222-2222-2222-222222222222', 'Acme Corp', NULL, 'subscribed to', 'Enterprise Plan ($2,400/mo)', 'Payment', NOW() - INTERVAL '2 hours'),
  ('d3333333-3333-3333-3333-333333333333', 'Elena Rostova', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80', 'pushed 8 commits to', 'Supabase Real-Time Engine', 'System', NOW() - INTERVAL '4 hours'),
  ('d4444444-4444-4444-4444-444444444444', 'Sophia Chen', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80', 'updated user role for', 'David Kim -> Developer', 'Auth', NOW() - INTERVAL '1 day')
ON CONFLICT DO NOTHING;
