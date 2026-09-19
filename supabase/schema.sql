-- ============================================
-- DESKLY DATABASE SCHEMA
-- Run this in Supabase SQL Editor (Dashboard > SQL Editor > New Query)
-- ============================================

-- 1. PROFILES TABLE
-- Extends Supabase's built-in auth.users with role info.
-- role = 'owner' (you) or 'member' (people you add later)
create table profiles (
  id uuid references auth.users(id) primary key,
  full_name text,
  role text not null default 'member' check (role in ('owner', 'member')),
  created_at timestamp with time zone default now()
);

-- 2. CLIENTS TABLE
create table clients (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  contact_number text,
  email text,
  project_description text,
  amount_decided numeric(10,2) default 0,
  status text default 'active' check (status in ('active', 'completed', 'archived')),
  created_by uuid references profiles(id),
  created_at timestamp with time zone default now()
);

-- 3. PROJECTS TABLE
create table projects (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references clients(id) on delete cascade,
  title text not null,
  status text default 'not_started' check (status in ('not_started', 'in_progress', 'completed')),
  notes text,
  is_public boolean default false,
  assigned_to uuid references profiles(id),
  created_at timestamp with time zone default now()
);

-- 4. PAYMENTS TABLE
create table payments (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references clients(id) on delete cascade,
  amount numeric(10,2) not null,
  payment_mode text not null check (payment_mode in ('cash', 'online')),
  payment_date date default current_date,
  created_by uuid references profiles(id),
  created_at timestamp with time zone default now()
);

-- 5. RECEIPTS TABLE
create table receipts (
  id uuid default gen_random_uuid() primary key,
  payment_id uuid references payments(id) on delete cascade,
  receipt_number text unique not null,
  signature_url text,
  pdf_url text,
  generated_at timestamp with time zone default now()
);

-- 6. SETTINGS TABLE (stores your uploaded signature, business name, etc.)
create table settings (
  id uuid default gen_random_uuid() primary key,
  owner_id uuid references profiles(id) unique,
  business_name text default 'Deskly',
  signature_url text,
  last_receipt_number int default 0
);

-- 7. NOTES TABLE (personal, private to the owner)
create table notes (
  id uuid default gen_random_uuid() primary key,
  owner_id uuid references profiles(id),
  content text not null,
  created_at timestamp with time zone default now()
);

-- 8. EXPENSES TABLE (personal, private to the owner)
create table expenses (
  id uuid default gen_random_uuid() primary key,
  owner_id uuid references profiles(id),
  category text not null,
  amount numeric(10,2) not null,
  expense_date date default current_date,
  notes text,
  created_at timestamp with time zone default now()
);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- This is what enforces Owner vs Member permissions at the database level.
-- ============================================

alter table profiles enable row level security;
alter table clients enable row level security;
alter table projects enable row level security;
alter table payments enable row level security;
alter table receipts enable row level security;
alter table settings enable row level security;
alter table notes enable row level security;
alter table expenses enable row level security;

-- Helper function: check if current user is an owner
create or replace function is_owner()
returns boolean as $$
  select role = 'owner' from profiles where id = auth.uid();
$$ language sql security definer;

-- PROFILES: everyone can see all profiles (needed to show member names), only owner can edit roles
create policy "Profiles are viewable by authenticated users"
  on profiles for select using (auth.role() = 'authenticated');

create policy "Owner can manage profiles"
  on profiles for all using (is_owner());

-- CLIENTS: owner has full access, members can only VIEW
create policy "Owner full access to clients"
  on clients for all using (is_owner());

create policy "Members can view clients"
  on clients for select using (auth.role() = 'authenticated');

-- PROJECTS: owner full access, members can view all + update status only on their assigned projects
create policy "Owner full access to projects"
  on projects for all using (is_owner());

create policy "Members can view projects"
  on projects for select using (auth.role() = 'authenticated');

create policy "Members can update status of their assigned projects"
  on projects for update using (
    auth.uid() = assigned_to and not is_owner()
  )
  with check (
    auth.uid() = assigned_to
  );

-- PAYMENTS: owner only (members should not see/manage payment info by default)
create policy "Owner full access to payments"
  on payments for all using (is_owner());

-- RECEIPTS: owner only
create policy "Owner full access to receipts"
  on receipts for all using (is_owner());

-- SETTINGS: owner only
create policy "Owner full access to settings"
  on settings for all using (is_owner());

-- NOTES & EXPENSES: strictly private, only the owner who created them can see/manage
create policy "Owner manages own notes"
  on notes for all using (auth.uid() = owner_id);

create policy "Owner manages own expenses"
  on expenses for all using (auth.uid() = owner_id);

-- ============================================
-- AUTO-CREATE PROFILE ON SIGNUP
-- First user to sign up becomes 'owner' automatically.
-- Everyone after that defaults to 'member' (you can upgrade them manually later).
-- ============================================
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    case when (select count(*) from profiles) = 0 then 'owner' else 'member' end
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
