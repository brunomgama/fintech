-- 1. Create the Profiles table in the 'public' schema
create table if not exists public.profiles (
  id uuid not null references auth.users(id) on delete cascade primary key,
  email text,
  first_name text,
  last_name text,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Enable Row Level Security (RLS)
alter table public.profiles enable row level security;

-- 3. Create RLS Policies
-- Policy 1: Anyone can view profiles (Public)
create policy "Public profiles are viewable by everyone" 
  on public.profiles for select 
  using ( true );

-- Policy 2: Users can only update their own profile
create policy "Users can update own profile" 
  on public.profiles for update 
  using ( auth.uid() = id );

-- Policy 3: Users can insert their own profile (Required if the trigger fails or for manual creation)
create policy "Users can insert own profile" 
  on public.profiles for insert 
  with check ( auth.uid() = id );


-- 4. Create the Function to handle new user signups
-- This function runs securely (security definer) to bypass RLS during creation
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, first_name, last_name, image_url)
  values (
    new.id, -- UUID from auth.users
    new.email,
    new.raw_user_meta_data->>'firstName',
    new.raw_user_meta_data->>'lastName',
    new.raw_user_meta_data->>'avatarUrl'
  );
  return new;
end;
$$;


-- 5. Create the Trigger
-- This ensures the function runs every time a new user signs up
drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();