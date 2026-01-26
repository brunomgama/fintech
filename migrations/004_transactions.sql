-- 1. Create the Transactions Table
create table public.transactions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  account_id uuid references public.accounts(id) on delete cascade not null,
  category_id uuid references public.categories(id) on delete set null,
  title text not null,
  amount numeric(12, 2) not null, -- Positive for Income, Negative for Expense
  date timestamp with time zone default now() not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Enable Row Level Security (RLS)
alter table public.transactions enable row level security;

-- 3. Create RLS Policies
-- Users can only see/edit their own transactions
create policy "Users can view own transactions" 
  on public.transactions for select 
  using ( auth.uid() = user_id );

create policy "Users can insert own transactions" 
  on public.transactions for insert 
  with check ( auth.uid() = user_id );

create policy "Users can update own transactions" 
  on public.transactions for update 
  using ( auth.uid() = user_id );

create policy "Users can delete own transactions" 
  on public.transactions for delete 
  using ( auth.uid() = user_id );


-- 4. AUTOMATION: Update Account Balance Automatically
-- This function runs inside Postgres every time a transaction is added or removed.

create or replace function public.update_account_balance()
returns trigger
language plpgsql
security definer
as $$
begin
  if (TG_OP = 'INSERT') then
    -- New Transaction: Add amount to account balance
    update public.accounts
    set balance = balance + NEW.amount
    where id = NEW.account_id;
    return NEW;
    
  elsif (TG_OP = 'DELETE') then
    -- Deleted Transaction: Reverse the amount
    update public.accounts
    set balance = balance - OLD.amount
    where id = OLD.account_id;
    return OLD;
    
  elsif (TG_OP = 'UPDATE') then
    -- Updated Transaction: Reverse OLD amount, Add NEW amount
    -- 1. Revert old
    update public.accounts
    set balance = balance - OLD.amount
    where id = OLD.account_id;
    
    -- 2. Apply new
    update public.accounts
    set balance = balance + NEW.amount
    where id = NEW.account_id;
    return NEW;
  end if;
  return null;
end;
$$;

-- 5. Attach the Trigger to the Table
drop trigger if exists on_transaction_change on public.transactions;

create trigger on_transaction_change
after insert or update or delete on public.transactions
for each row execute procedure public.update_account_balance();