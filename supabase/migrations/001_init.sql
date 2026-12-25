-- Al-Fauzan Academy schema
-- Apply in the Supabase SQL editor or via the Supabase CLI.

create extension if not exists "pgcrypto";

create type enquiry_status as enum (
  'new',
  'contacted',
  'trial_scheduled',
  'trial_completed',
  'enrolled',
  'closed'
);

create table if not exists enquiries (
  id uuid primary key default gen_random_uuid(),
  reference text unique not null,
  type text not null check (type in ('trial', 'contact')),
  name text not null,
  whatsapp text not null,
  email text,
  age_group text,
  course text,
  level text,
  preferred_language text,
  preferred_time text,
  timezone text,
  notes text,
  message text,
  status enquiry_status not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists courses (
  slug text primary key,
  payload jsonb not null,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists teachers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  qualifications text,
  specialisation text,
  bio text,
  photo_path text,
  published boolean not null default false
);

create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  quote text not null,
  video_url text,
  approved boolean not null default false
);

create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text,
  body text not null,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  published boolean not null default false
);

create table if not exists site_settings (
  id int primary key default 1,
  contact jsonb not null default '{}'::jsonb
);

alter table enquiries enable row level security;
alter table courses enable row level security;
alter table teachers enable row level security;
alter table testimonials enable row level security;
alter table articles enable row level security;
alter table faqs enable row level security;
alter table site_settings enable row level security;

create policy "Public can submit enquiries"
  on enquiries for insert
  to anon
  with check (true);

create policy "Admins manage enquiries"
  on enquiries for all
  to authenticated
  using (auth.jwt() ->> 'role' = 'admin')
  with check (auth.jwt() ->> 'role' = 'admin');

create policy "Public read published courses"
  on courses for select
  to anon
  using (published = true);

create policy "Public read published teachers"
  on teachers for select
  to anon
  using (published = true);

create policy "Public read approved testimonials"
  on testimonials for select
  to anon
  using (approved = true);

create policy "Public read published articles"
  on articles for select
  to anon
  using (published = true);

create policy "Public read published faqs"
  on faqs for select
  to anon
  using (published = true);

create policy "Admins manage courses" on courses for all to authenticated using (true) with check (true);
create policy "Admins manage teachers" on teachers for all to authenticated using (true) with check (true);
create policy "Admins manage testimonials" on testimonials for all to authenticated using (true) with check (true);
create policy "Admins manage articles" on articles for all to authenticated using (true) with check (true);
create policy "Admins manage faqs" on faqs for all to authenticated using (true) with check (true);
create policy "Admins manage settings" on site_settings for all to authenticated using (true) with check (true);
