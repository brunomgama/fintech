-- =========================================================
-- OPTIONAL: RESET SCRIPT
-- Uncomment the lines below if you want to wipe data and start fresh.
-- =========================================================
-- drop table if exists public.expense_shares;
-- drop table if exists public.split_expenses;
-- drop table if exists public.group_members;
-- drop table if exists public.groups;
-- drop function if exists get_my_group_ids;


-- =========================================================
-- STEP 1: CREATE TABLES
-- =========================================================

-- Table 1: Groups
create table if not exists public.groups (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  icon text default 'people',
  color text default 'bg-black',
  created_by uuid references auth.users(id)
);

-- Table 2: Group Members
create table if not exists public.group_members (
  id uuid default gen_random_uuid() primary key,
  group_id uuid references public.groups(id) on delete cascade,
  user_id uuid references auth.users(id),
  name text not null,
  avatar_initials text not null
);

-- Table 3: Expenses
create table if not exists public.split_expenses (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  group_id uuid references public.groups(id) on delete cascade,
  paid_by uuid references public.group_members(id),
  title text not null,
  amount numeric not null,
  split_type text default 'equal'
);

-- Table 4: Shares (Debts)
create table if not exists public.expense_shares (
  id uuid default gen_random_uuid() primary key,
  expense_id uuid references public.split_expenses(id) on delete cascade,
  member_id uuid references public.group_members(id),
  owed_amount numeric not null,
  is_paid boolean default false
);


-- =========================================================
-- STEP 2: CREATE HELPER FUNCTION
-- =========================================================
-- This function is used by the policies to detect membership

create or replace function get_my_group_ids()
returns setof uuid
language sql
security definer
stable
as $$
  select group_id from public.group_members where user_id = auth.uid();
$$;


-- =========================================================
-- STEP 3: ENABLE RLS & POLICIES
-- =========================================================

-- ---------------------------------------------------------
-- 1. GROUPS SECURITY
-- ---------------------------------------------------------
alter table public.groups enable row level security;

-- Drop old policies to prevent duplicates if re-running
drop policy if exists "View groups I belong to" on public.groups;
drop policy if exists "Create groups" on public.groups;

-- Policy: View groups (Member OR Creator)
-- FIX APPLIED HERE: Added "or created_by = auth.uid()"
create policy "View groups I belong to"
  on public.groups for select
  using ( 
    id in (select get_my_group_ids()) 
    or 
    created_by = auth.uid() 
  );

-- Policy: Create groups
create policy "Create groups"
  on public.groups for insert
  with check ( auth.uid() = created_by );


-- ---------------------------------------------------------
-- 2. MEMBERS SECURITY
-- ---------------------------------------------------------
alter table public.group_members enable row level security;

drop policy if exists "View members in my groups" on public.group_members;
drop policy if exists "Add members to my groups" on public.group_members;

-- Policy: View members
create policy "View members in my groups"
  on public.group_members for select
  using ( group_id in (select get_my_group_ids()) );

-- Policy: Add members
create policy "Add members to my groups"
  on public.group_members for insert
  with check (
    -- Allow if I created the group (to add myself) OR if I am already a member
    exists (select 1 from public.groups where id = group_id and created_by = auth.uid())
    or 
    group_id in (select get_my_group_ids())
  );


-- ---------------------------------------------------------
-- 3. EXPENSES SECURITY
-- ---------------------------------------------------------
alter table public.split_expenses enable row level security;

drop policy if exists "View expenses in my groups" on public.split_expenses;
drop policy if exists "Create expenses in my groups" on public.split_expenses;

-- Policy: View expenses
create policy "View expenses in my groups"
  on public.split_expenses for select
  using ( group_id in (select get_my_group_ids()) );

-- Policy: Create expenses
create policy "Create expenses in my groups"
  on public.split_expenses for insert
  with check ( group_id in (select get_my_group_ids()) );


-- ---------------------------------------------------------
-- 4. SHARES SECURITY
-- ---------------------------------------------------------
alter table public.expense_shares enable row level security;

drop policy if exists "View shares in my groups" on public.expense_shares;
drop policy if exists "Insert shares in my groups" on public.expense_shares;

-- Policy: View shares
create policy "View shares in my groups"
  on public.expense_shares for select
  using (
    exists (
      select 1 from public.split_expenses se
      where se.id = expense_shares.expense_id
      and se.group_id in (select get_my_group_ids())
    )
  );

-- Policy: Insert shares
create policy "Insert shares in my groups"
  on public.expense_shares for insert
  with check (
    exists (
      select 1 from public.split_expenses se
      where se.id = expense_shares.expense_id
      and se.group_id in (select get_my_group_ids())
    )
  );

-- =========================================================
-- FIX: ADD MISSING UPDATE/DELETE POLICIES
-- =========================================================

-- 1. GROUPS: Only the Creator can Edit or Delete
create policy "Update my groups"
  on public.groups for update
  using ( created_by = auth.uid() );

create policy "Delete my groups"
  on public.groups for delete
  using ( created_by = auth.uid() );

-- 2. EXPENSES: Any group member can Edit or Delete expenses
create policy "Update expenses in my groups"
  on public.split_expenses for update
  using ( group_id in (select get_my_group_ids()) );

create policy "Delete expenses in my groups"
  on public.split_expenses for delete
  using ( group_id in (select get_my_group_ids()) );

-- 3. SHARES: Allow deleting shares (Required when updating expense amounts)
create policy "Delete shares in my groups"
  on public.expense_shares for delete
  using (
    exists (
      select 1 from public.split_expenses se
      where se.id = expense_shares.expense_id
      and se.group_id in (select get_my_group_ids())
    )
  );