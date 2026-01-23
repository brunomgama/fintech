-- 1. (Optional) Drop the old table if it exists
drop table if exists public.accounts;

-- 2. Create the Accounts table with all UI fields
create table public.accounts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  balance numeric(12, 2) default 0.00 not null,
  type text default 'Physical',
  last_digits text default '0000',
  color text default 'bg-gray-900',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Enable RLS
alter table public.accounts enable row level security;

-- 4. Re-apply Policies (Since dropping the table deletes policies)
create policy "Users can view own accounts" on public.accounts for select using ( auth.uid() = user_id );
create policy "Users can create own accounts" on public.accounts for insert with check ( auth.uid() = user_id );
create policy "Users can update own accounts" on public.accounts for update using ( auth.uid() = user_id );
create policy "Users can delete own accounts" on public.accounts for delete using ( auth.uid() = user_id );