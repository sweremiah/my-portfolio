-- ============================================================================
-- Portfolio Monthly Analytics & Per-Visit Stay Duration (Supabase / Postgres)
-- Run this in your Supabase SQL Editor once.
-- ============================================================================

-- 1. Monthly aggregated counters (one row per year + month in Asia/Manila)
create table if not exists public.monthly_portfolio_stats (
  year smallint not null,
  month smallint not null check (month between 1 and 12),
  views integer not null default 0,
  developer_pokes integer not null default 0,
  mug_refills integer not null default 0,
  updated_at timestamptz not null default now(),
  primary key (year, month)
);

-- 2. Per-visit stay duration (one row per unique visit/view session)
create table if not exists public.portfolio_visit_durations (
  id uuid primary key default gen_random_uuid(),
  session_id text not null unique,
  year smallint not null,
  month smallint not null check (month between 1 and 12),
  duration_seconds integer not null default 0 check (duration_seconds >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_portfolio_visit_durations_year_month
  on public.portfolio_visit_durations (year, month);

-- Enable Row Level Security (no direct browser writes; server uses service_role)
alter table public.monthly_portfolio_stats enable row level security;
alter table public.portfolio_visit_durations enable row level security;

-- Atomic monthly counter increment RPC (prevents concurrent lost updates)
create or replace function public.increment_monthly_stat(
  p_year smallint,
  p_month smallint,
  p_views integer default 0,
  p_pokes integer default 0,
  p_refills integer default 0
)
returns public.monthly_portfolio_stats
language sql
security definer
set search_path = public
as $$
  insert into public.monthly_portfolio_stats (
    year,
    month,
    views,
    developer_pokes,
    mug_refills,
    updated_at
  )
  values (
    p_year,
    p_month,
    greatest(0, p_views),
    greatest(0, p_pokes),
    greatest(0, p_refills),
    now()
  )
  on conflict (year, month) do update
    set views = public.monthly_portfolio_stats.views + greatest(0, p_views),
        developer_pokes = public.monthly_portfolio_stats.developer_pokes + greatest(0, p_pokes),
        mug_refills = public.monthly_portfolio_stats.mug_refills + greatest(0, p_refills),
        updated_at = now()
  returning *;
$$;

-- Atomic per-visit duration upsert RPC (accumulates active seconds into one row per visit)
create or replace function public.record_visit_duration(
  p_session_id text,
  p_year smallint,
  p_month smallint,
  p_delta_seconds integer
)
returns public.portfolio_visit_durations
language sql
security definer
set search_path = public
as $$
  insert into public.portfolio_visit_durations (
    session_id,
    year,
    month,
    duration_seconds,
    created_at,
    updated_at
  )
  values (
    p_session_id,
    p_year,
    p_month,
    least(3600, greatest(0, p_delta_seconds)),
    now(),
    now()
  )
  on conflict (session_id) do update
    set duration_seconds = least(
          3600,
          public.portfolio_visit_durations.duration_seconds + greatest(0, p_delta_seconds)
        ),
        updated_at = now()
  returning *;
$$;

-- Helpful summary view for inspecting monthly & average visit durations in Supabase
create or replace view public.monthly_duration_summary as
select
  year,
  month,
  count(*)::integer as visit_count,
  coalesce(sum(duration_seconds), 0)::bigint as total_duration_seconds,
  coalesce(round(avg(duration_seconds)), 0)::integer as avg_duration_seconds
from public.portfolio_visit_durations
group by year, month
order by year desc, month desc;
