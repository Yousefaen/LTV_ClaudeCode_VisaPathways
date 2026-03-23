-- Visa Pathways — Initial Schema
-- Run this migration in your Supabase SQL Editor

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- User profiles table
create table if not exists user_profiles (
  id uuid primary key default gen_random_uuid(),
  visa_status text not null,
  graduation_date date not null,
  degree_level text not null,
  is_stem boolean default false,
  has_offer boolean default false,
  career_goal text not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Checklist progress table
create table if not exists checklist_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references user_profiles(id) on delete cascade,
  item_key text not null,
  status text default 'NOT_STARTED' check (status in ('NOT_STARTED', 'IN_PROGRESS', 'DONE')),
  updated_at timestamptz default now(),
  unique(user_id, item_key)
);

-- Indexes for performance
create index if not exists idx_checklist_progress_user_id on checklist_progress(user_id);

-- Row Level Security (RLS) policies
-- Enable RLS on both tables
alter table user_profiles enable row level security;
alter table checklist_progress enable row level security;

-- Allow anonymous access (since we're using client-side user IDs via localStorage)
-- In production, you'd want proper auth — these are permissive for the MVP
create policy "Allow anonymous insert on user_profiles"
  on user_profiles for insert
  with check (true);

create policy "Allow anonymous select on user_profiles"
  on user_profiles for select
  using (true);

create policy "Allow anonymous update on user_profiles"
  on user_profiles for update
  using (true);

create policy "Allow anonymous insert on checklist_progress"
  on checklist_progress for insert
  with check (true);

create policy "Allow anonymous select on checklist_progress"
  on checklist_progress for select
  using (true);

create policy "Allow anonymous update on checklist_progress"
  on checklist_progress for update
  using (true);

-- Updated_at trigger function
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Apply trigger to both tables
create trigger update_user_profiles_updated_at
  before update on user_profiles
  for each row execute function update_updated_at_column();

create trigger update_checklist_progress_updated_at
  before update on checklist_progress
  for each row execute function update_updated_at_column();
