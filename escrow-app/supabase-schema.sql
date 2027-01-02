-- Dextrosoft OÜ — Production Supabase PostgreSQL Schema with Real Server-Side RBAC (RLS)
-- Paste into Supabase SQL Editor to enable real logins, cross-device bookings & admin alerts.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role text not null default 'seeker' check (role in ('seeker', 'agent', 'admin', 'safety_desk', 'finance')),
  market text not null default 'GH' check (market in ('GH', 'EU')),
  mode_of_transport text default 'virtual',
  v1_verified boolean not null default false,
  v2_verified boolean not null default false,
  v3_verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.partner_applications (
  id uuid primary key default gen_random_uuid(),
  applicant_id uuid references public.profiles(id) on delete set null,
  applicant_name text not null,
  applicant_phone text not null,
  applicant_email text not null,
  category_code text not null,
  market text not null check (market in ('GH', 'EU')),
  guarantor_name text not null,
  guarantor_phone text not null,
  guarantor_relation text,
  documents jsonb not null default '[]'::jsonb,
  status text not null default 'PENDING_REVIEW' check (status in ('PENDING_REVIEW', 'APPROVED', 'REJECTED')),
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id text primary key,
  buyer_id uuid references public.profiles(id) on delete set null,
  buyer_phone text not null,
  buyer_email text not null,
  buyer_id_code text not null,
  task_description text not null,
  data_consent_at timestamptz not null default now(),
  agent_id uuid references public.profiles(id) on delete set null,
  market text not null check (market in ('GH', 'EU')),
  cat_code text not null,
  title text not null,
  gross numeric(12,2) not null check (gross > 0),
  payment_method text not null,
  gateway_ref text,
  idempotency_key text unique,
  status text not null default 'PENDING' check (status in ('PENDING', 'IN_ESCROW', 'RELEASED', 'REFUNDED')),
  created_at timestamptz not null default now()
);

create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  market text not null check (market in ('GH', 'EU')),
  sender_name text not null,
  subject text not null,
  message text not null,
  status text not null default 'OPEN' check (status in ('OPEN', 'RESOLVED')),
  created_at timestamptz not null default now()
);

create table if not exists public.sos_alerts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  market text not null check (market in ('GH', 'EU')),
  note text not null,
  created_at timestamptz not null default now()
);

-- Helper: check if current authenticated user is Admin
create or replace function public.is_admin()
returns boolean language sql security definer stable as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'safety_desk', 'finance')
  );
$$;

-- Enable Row-Level Security (RLS) on every table
alter table public.profiles enable row level security;
alter table public.partner_applications enable row level security;
alter table public.orders enable row level security;
alter table public.support_tickets enable row level security;
alter table public.sos_alerts enable row level security;

-- Profiles: users read/update only their own (cannot self-promote to admin); admins read all
create policy "profiles_select_own_or_admin" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "profiles_update_own_safe" on public.profiles for update using (id = auth.uid()) with check (role = (select role from public.profiles where id = auth.uid()));

-- Partner Applications: applicant creates & sees own; admin sees & approves/rejects ALL
create policy "apps_insert_self" on public.partner_applications for insert with check (applicant_id = auth.uid());
create policy "apps_select_own_or_admin" on public.partner_applications for select using (applicant_id = auth.uid() or public.is_admin());
create policy "apps_admin_update" on public.partner_applications for update using (public.is_admin());

-- Orders: buyer/assigned agent see own; admins see all
create policy "orders_select_party_or_admin" on public.orders for select using (buyer_id = auth.uid() or agent_id = auth.uid() or public.is_admin());
create policy "orders_insert_buyer" on public.orders for insert with check (buyer_id = auth.uid());
create policy "orders_admin_update" on public.orders for update using (public.is_admin());

-- Support & SOS: anyone signed in can submit; ONLY admins read/manage all
create policy "tickets_insert_auth" on public.support_tickets for insert with check (user_id = auth.uid());
create policy "tickets_select_own_or_admin" on public.support_tickets for select using (user_id = auth.uid() or public.is_admin());
create policy "sos_insert_auth" on public.sos_alerts for insert with check (user_id = auth.uid());
create policy "sos_select_admin" on public.sos_alerts for select using (public.is_admin());
