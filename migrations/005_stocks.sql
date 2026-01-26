-- 1. Create Portfolio Table
create table public.portfolio (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  symbol text not null, -- e.g. "AAPL"
  name text not null,   -- e.g. "Apple Inc"
  shares numeric(10, 4) not null default 0, -- Supports fractional shares
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
  asset_type text check (asset_type in ('stock', 'etf', 'crypto')) default 'stock'
);

-- 2. Enable Security
alter table public.portfolio enable row level security;

-- 3. RLS Policies
create policy "Users can view own portfolio" on public.portfolio for select using ( auth.uid() = user_id );
create policy "Users can create portfolio items" on public.portfolio for insert with check ( auth.uid() = user_id );
create policy "Users can update own portfolio" on public.portfolio for update using ( auth.uid() = user_id );
create policy "Users can delete own portfolio" on public.portfolio for delete using ( auth.uid() = user_id );