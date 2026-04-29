-- Stride — Supabase schema
-- Run this once in Supabase SQL editor (or `supabase db push`).
-- Requires Supabase Auth (enabled by default).

-- =========================================================
-- profiles — one row per authenticated user
-- =========================================================
create table if not exists public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  name       text not null,
  age        int  check (age between 1 and 120),
  gender     text check (gender in ('male','female','other','prefer-not')),
  weight     numeric(5,1) check (weight between 20 and 400),
  height     int check (height between 80 and 250),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- =========================================================
-- goals — up to 5 per user, enforced by a trigger below
-- =========================================================
create table if not exists public.goals (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  activity_id  text not null,           -- FK (logical) to src/data/activities.js
  label        text not null,
  icon         text,
  target       int  not null check (target > 0),
  unit         text not null,
  est_calories int  not null default 0,
  created_at   timestamptz not null default now()
);
create index if not exists goals_user_idx on public.goals(user_id);

create or replace function public.enforce_goal_limit()
returns trigger language plpgsql as $$
begin
  if (select count(*) from public.goals where user_id = new.user_id) >= 5 then
    raise exception 'Goal limit reached (max 5 per user)';
  end if;
  return new;
end $$;

drop trigger if exists goals_limit on public.goals;
create trigger goals_limit
  before insert on public.goals
  for each row execute function public.enforce_goal_limit();

-- =========================================================
-- logs — one row per (user, date, goal). Upsert by primary key.
-- =========================================================
create table if not exists public.logs (
  user_id  uuid not null references auth.users(id) on delete cascade,
  date     date not null,
  goal_id  uuid not null references public.goals(id) on delete cascade,
  done     boolean not null default true,
  created_at timestamptz not null default now(),
  primary key (user_id, date, goal_id)
);
create index if not exists logs_user_date_idx on public.logs(user_id, date desc);

-- =========================================================
-- shares — public snapshot of a daily card
-- =========================================================
create table if not exists public.shares (
  id         text primary key,              -- short slug e.g. 'sh_ab12cd'
  user_id    uuid not null references auth.users(id) on delete cascade,
  date       date not null,
  display_name text not null,               -- 'Devarsh I.' — snapshot at share time
  snapshot   jsonb not null,                -- { goals:[{label,icon,done,est_calories,target,unit}], kcal, pct }
  created_at timestamptz not null default now()
);
create index if not exists shares_user_idx on public.shares(user_id);

-- =========================================================
-- stats_public — materialized counters for the Home page.
-- Refreshed periodically (or on every write via a trigger if you prefer).
-- Exposed via a VIEW that anon can SELECT from.
-- =========================================================
create or replace view public.stats_public as
select
  (select count(*) from public.profiles)                             as users_total,
  (select count(distinct user_id) from public.logs where date >= current_date - interval '7 days') as active_last_7d,
  (select coalesce(sum(est_calories), 0)
     from public.logs l join public.goals g on g.id = l.goal_id)     as kcal_total,
  (select count(*) from public.logs)                                 as goals_completed_total;

-- =========================================================
-- Row Level Security
-- =========================================================
alter table public.profiles enable row level security;
alter table public.goals    enable row level security;
alter table public.logs     enable row level security;
alter table public.shares   enable row level security;

-- profiles: owner read/write; anon can read only public display_name (we don't store email here)
drop policy if exists "profiles owner read"   on public.profiles;
drop policy if exists "profiles owner write"  on public.profiles;
drop policy if exists "profiles owner update" on public.profiles;
drop policy if exists "profiles owner delete" on public.profiles;
create policy "profiles owner read"   on public.profiles for select using (auth.uid() = id);
create policy "profiles owner write"  on public.profiles for insert with check (auth.uid() = id);
create policy "profiles owner update" on public.profiles for update using (auth.uid() = id);
create policy "profiles owner delete" on public.profiles for delete using (auth.uid() = id);

-- goals: owner only
drop policy if exists "goals owner all" on public.goals;
create policy "goals owner all" on public.goals for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- logs: owner only
drop policy if exists "logs owner all" on public.logs;
create policy "logs owner all" on public.logs for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- shares: anyone can SELECT by id (public links); only owner can INSERT/DELETE
drop policy if exists "shares public read"   on public.shares;
drop policy if exists "shares owner insert"  on public.shares;
drop policy if exists "shares owner delete"  on public.shares;
create policy "shares public read"  on public.shares for select using (true);
create policy "shares owner insert" on public.shares for insert with check (auth.uid() = user_id);
create policy "shares owner delete" on public.shares for delete using (auth.uid() = user_id);

-- Auto-touch updated_at on profiles
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();
