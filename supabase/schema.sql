-- Gurnam Farms — production schema (profiles + waitlist + RLS)
-- Run in Supabase Dashboard → SQL Editor

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Profiles (extends auth.users)
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  phone_number text,
  role text not null default 'customer' check (role in ('admin', 'customer')),
  created_at timestamptz not null default now()
);

create index if not exists profiles_role_idx on public.profiles (role);
create index if not exists profiles_email_idx on public.profiles (email);

alter table public.profiles enable row level security;

-- ---------------------------------------------------------------------------
-- Waitlist
-- ---------------------------------------------------------------------------
create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  full_name text not null,
  phone_number text not null,
  whatsapp_number text,
  email text,
  locality text,
  area text,
  pincode text,
  address text not null,
  season text,
  vegetables text[] default '{}',
  family_size text,
  delivery_frequency text,
  monthly_budget text,
  whatsapp_consent boolean not null default false,
  contacted boolean not null default false,
  payment_received boolean not null default false,
  land_allotted boolean not null default false,
  welcome_sent boolean not null default false,
  first_delivery boolean not null default false,
  second_delivery boolean not null default false,
  third_delivery boolean not null default false,
  active_customer boolean not null default false,
  cancelled boolean not null default false,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Migrate existing deployments (safe to re-run)
alter table public.waitlist add column if not exists user_id uuid references auth.users (id) on delete set null;
alter table public.waitlist add column if not exists contacted boolean not null default false;
alter table public.waitlist add column if not exists payment_received boolean not null default false;
alter table public.waitlist add column if not exists land_allotted boolean not null default false;
alter table public.waitlist add column if not exists first_delivery boolean not null default false;
alter table public.waitlist add column if not exists second_delivery boolean not null default false;
alter table public.waitlist add column if not exists third_delivery boolean not null default false;
alter table public.waitlist add column if not exists active_customer boolean not null default false;
alter table public.waitlist add column if not exists notes text;
alter table public.waitlist add column if not exists welcome_sent boolean not null default false;
alter table public.waitlist add column if not exists cancelled boolean not null default false;
alter table public.waitlist add column if not exists updated_at timestamptz not null default now();

create index if not exists waitlist_user_id_idx on public.waitlist (user_id);
create index if not exists waitlist_created_at_idx on public.waitlist (created_at desc);
create index if not exists waitlist_season_idx on public.waitlist (season);
create index if not exists waitlist_full_name_idx on public.waitlist (full_name);
create index if not exists waitlist_phone_number_idx on public.waitlist (phone_number);

alter table public.waitlist enable row level security;

-- ---------------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, phone_number, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'phone_number', ''),
    coalesce(nullif(new.raw_user_meta_data ->> 'role', ''), 'customer')
  )
  on conflict (id) do update set
    email = excluded.email,
    full_name = coalesce(nullif(excluded.full_name, ''), profiles.full_name),
    phone_number = coalesce(nullif(excluded.phone_number, ''), profiles.phone_number);
  return new;
end;
$$;

-- trigger to keep updated_at current on updates
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_waitlist_updated_at on public.waitlist;
create trigger set_waitlist_updated_at
  before update on public.waitlist
  for each row execute function public.set_updated_at();

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Profiles RLS
-- ---------------------------------------------------------------------------
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile"
  on public.profiles for select
  to authenticated
  using (id = auth.uid() or public.is_admin());

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile"
  on public.profiles for update
  to authenticated
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

drop policy if exists "Admins delete profiles" on public.profiles;
create policy "Admins delete profiles"
  on public.profiles for delete
  to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- Waitlist RLS
-- ---------------------------------------------------------------------------
drop policy if exists "Public can submit waitlist" on public.waitlist;
drop policy if exists "Admins can read waitlist" on public.waitlist;
drop policy if exists "Admins can delete waitlist" on public.waitlist;

drop policy if exists "Customers read own waitlist" on public.waitlist;
create policy "Customers read own waitlist"
  on public.waitlist for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());

drop policy if exists "Customers insert own waitlist" on public.waitlist;
create policy "Customers insert own waitlist"
  on public.waitlist for insert
  to authenticated
  with check (
    user_id = auth.uid()
    and not public.is_admin()
  );

drop policy if exists "Customers update own waitlist" on public.waitlist;
create policy "Customers update own waitlist"
  on public.waitlist for update
  to authenticated
  using (user_id = auth.uid() and not public.is_admin())
  with check (user_id = auth.uid() and not public.is_admin());

drop policy if exists "Admins manage waitlist" on public.waitlist;
create policy "Admins manage waitlist"
  on public.waitlist for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Promote first admin (run once after creating user in Auth)
-- replace email with your admin email:
--
-- update public.profiles
-- set role = 'admin'
-- where email = 'admin@gurnamfarms.com';
-- ---------------------------------------------------------------------------
