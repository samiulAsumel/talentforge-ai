-- TalentForge AI — Supabase Schema
-- Run this in your Supabase SQL editor after creating the project

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles (extends auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text,
  avatar_url text,
  job_title text,
  location text,
  plan text not null default 'free' check (plan in ('free', 'pro', 'enterprise')),
  analyses_used int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Resumes
create table public.resumes (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  name text not null,
  content text not null default '',
  file_url text,
  ats_score int check (ats_score between 0 and 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ATS Analyses
create table public.analyses (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  resume_id uuid references public.resumes(id) on delete set null,
  job_title text,
  company text,
  job_description text not null,
  overall_score int,
  keyword_score int,
  format_score int,
  relevance_score int,
  readability_score int,
  analysis_data jsonb,
  created_at timestamptz not null default now()
);

-- Job Applications Tracker
create table public.applications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  company text not null,
  job_title text not null,
  status text not null default 'saved' check (status in ('saved', 'applied', 'screening', 'interview', 'offer', 'rejected')),
  job_url text,
  salary_range text,
  location text,
  notes text,
  resume_id uuid references public.resumes(id) on delete set null,
  ats_score int,
  applied_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- RLS Policies
alter table public.profiles enable row level security;
alter table public.resumes enable row level security;
alter table public.analyses enable row level security;
alter table public.applications enable row level security;

-- Users can only access their own data
create policy "profiles_own" on public.profiles for all using (auth.uid() = id);
create policy "resumes_own" on public.resumes for all using (auth.uid() = user_id);
create policy "analyses_own" on public.analyses for all using (auth.uid() = user_id);
create policy "applications_own" on public.applications for all using (auth.uid() = user_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'full_name'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Updated_at trigger
create or replace function public.set_updated_at()
returns trigger language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_profiles_updated_at before update on public.profiles for each row execute procedure public.set_updated_at();
create trigger set_resumes_updated_at before update on public.resumes for each row execute procedure public.set_updated_at();
create trigger set_applications_updated_at before update on public.applications for each row execute procedure public.set_updated_at();
