-- 1. Create the flexible Categories table
create table public.categories (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade, -- NULL = System Category
  name text not null,
  type text check (type in ('income', 'expense')), -- Optional: NULL = Flexible (Both)
  icon text not null,
  color text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Enable Security (RLS)
alter table public.categories enable row level security;

-- 3. RLS Policies

-- Policy 1: Viewing Categories
-- Users can see "System Defaults" (user_id is null) AND their own custom categories
create policy "Users can view defaults and own categories" 
  on public.categories for select 
  using ( 
    user_id is null 
    or 
    auth.uid() = user_id 
  );

-- Policy 2: Creating Categories
-- Users can only create categories for themselves (user_id must match auth.uid)
create policy "Users can create own categories" 
  on public.categories for insert 
  with check ( auth.uid() = user_id );

-- Policy 3: Updating/Deleting Categories
-- Users can only edit/delete their OWN categories, never System ones
create policy "Users can update own categories" 
  on public.categories for update 
  using ( auth.uid() = user_id );

create policy "Users can delete own categories" 
  on public.categories for delete 
  using ( auth.uid() = user_id );

-- 4. Seed System Default Categories (Admin level)
insert into public.categories (name, type, icon, color) values
  ('Groceries', 'expense', 'cart', 'bg-orange-100'),
  ('Rent', 'expense', 'home', 'bg-blue-100'),
  ('Salary', 'income', 'cash', 'bg-green-100'),
  ('Entertainment', 'expense', 'film', 'bg-purple-100'),
  ('Family', null, 'people', 'bg-yellow-100'),
  ('Transfer', null, 'swap-horizontal', 'bg-gray-100');