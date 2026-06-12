create extension if not exists "pgcrypto";

create table if not exists public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.pins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  image_url text not null,
  title text not null,
  description text,
  aspect_ratio numeric(8, 4) not null check (aspect_ratio > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.boards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  title text not null,
  is_private boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists pins_created_at_idx on public.pins (created_at desc);
create index if not exists pins_user_id_idx on public.pins (user_id);
create index if not exists boards_user_id_idx on public.boards (user_id);

alter table public.users enable row level security;
alter table public.pins enable row level security;
alter table public.boards enable row level security;

drop policy if exists "Profiles are publicly readable" on public.users;
create policy "Profiles are publicly readable"
  on public.users for select
  using (true);

drop policy if exists "Users can insert their own profile" on public.users;
create policy "Users can insert their own profile"
  on public.users for insert
  to authenticated
  with check (auth.uid() = id);

drop policy if exists "Users can update their own profile" on public.users;
create policy "Users can update their own profile"
  on public.users for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Pins are publicly readable" on public.pins;
create policy "Pins are publicly readable"
  on public.pins for select
  using (true);

drop policy if exists "Authenticated users can insert their own pins" on public.pins;
create policy "Authenticated users can insert their own pins"
  on public.pins for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Authenticated users can update their own pins" on public.pins;
create policy "Authenticated users can update their own pins"
  on public.pins for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Authenticated users can delete their own pins" on public.pins;
create policy "Authenticated users can delete their own pins"
  on public.pins for delete
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can read their own boards" on public.boards;
create policy "Users can read their own boards"
  on public.boards for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own boards" on public.boards;
create policy "Users can insert their own boards"
  on public.boards for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own boards" on public.boards;
create policy "Users can update their own boards"
  on public.boards for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own boards" on public.boards;
create policy "Users can delete their own boards"
  on public.boards for delete
  to authenticated
  using (auth.uid() = user_id);
