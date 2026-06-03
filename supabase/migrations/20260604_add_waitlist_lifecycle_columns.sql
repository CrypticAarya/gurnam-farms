-- Migration: add missing waitlist lifecycle fields
-- Run this in Supabase SQL Editor for the current project.

alter table public.waitlist add column if not exists user_id uuid references auth.users (id) on delete set null;
alter table public.waitlist add column if not exists contacted boolean not null default false;
alter table public.waitlist add column if not exists payment_received boolean not null default false;
alter table public.waitlist add column if not exists land_allotted boolean not null default false;
alter table public.waitlist add column if not exists welcome_sent boolean not null default false;
alter table public.waitlist add column if not exists first_delivery boolean not null default false;
alter table public.waitlist add column if not exists second_delivery boolean not null default false;
alter table public.waitlist add column if not exists third_delivery boolean not null default false;
alter table public.waitlist add column if not exists active_customer boolean not null default false;
alter table public.waitlist add column if not exists cancelled boolean not null default false;
alter table public.waitlist add column if not exists notes text;
alter table public.waitlist add column if not exists updated_at timestamptz not null default now();

-- Optional indexes for the new columns if needed.
create index if not exists waitlist_user_id_idx on public.waitlist (user_id);
create index if not exists waitlist_created_at_idx on public.waitlist (created_at desc);
create index if not exists waitlist_season_idx on public.waitlist (season);
create index if not exists waitlist_full_name_idx on public.waitlist (full_name);
create index if not exists waitlist_phone_number_idx on public.waitlist (phone_number);
