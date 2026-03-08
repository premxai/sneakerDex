-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- =============================================
-- PROFILES TABLE
-- =============================================
create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  username text unique,
  avatar_url text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- =============================================
-- SNEAKERS TABLE (collection + wishlist)
-- =============================================
create table public.sneakers (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  brand text not null,
  colorway text,
  year integer,
  retail_price numeric(10,2),
  current_value numeric(10,2),
  condition text check (condition in ('DS', 'VNDS', 'Used')) default 'DS',
  rarity text check (rarity in ('LEGENDARY', 'VINTAGE', 'COMMON')) not null default 'COMMON',
  image_url text,
  notes text,
  is_wishlist boolean not null default false,
  key_facts jsonb,
  sneakerdb_id text,
  collab_keywords text[],
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- =============================================
-- COLLECTION SNAPSHOTS (for worth chart)
-- =============================================
create table public.collection_snapshots (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  total_value numeric(10,2) not null,
  sneaker_count integer not null,
  snapshot_date date not null default current_date,
  unique(user_id, snapshot_date)
);

-- =============================================
-- INDEXES
-- =============================================
create index sneakers_user_id_idx on public.sneakers(user_id);
create index sneakers_rarity_idx on public.sneakers(rarity);
create index sneakers_is_wishlist_idx on public.sneakers(is_wishlist);
create index snapshots_user_date_idx on public.collection_snapshots(user_id, snapshot_date desc);

-- =============================================
-- ROW LEVEL SECURITY
-- =============================================
alter table public.profiles enable row level security;
alter table public.sneakers enable row level security;
alter table public.collection_snapshots enable row level security;

-- Profiles policies
create policy "Users view own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users update own profile"
  on public.profiles for update using (auth.uid() = id);
create policy "Users insert own profile"
  on public.profiles for insert with check (auth.uid() = id);

-- Sneakers policies
create policy "Users view own sneakers"
  on public.sneakers for select using (auth.uid() = user_id);
create policy "Users insert own sneakers"
  on public.sneakers for insert with check (auth.uid() = user_id);
create policy "Users update own sneakers"
  on public.sneakers for update using (auth.uid() = user_id);
create policy "Users delete own sneakers"
  on public.sneakers for delete using (auth.uid() = user_id);

-- Collection snapshots policies
create policy "Users view own snapshots"
  on public.collection_snapshots for select using (auth.uid() = user_id);
create policy "Users insert own snapshots"
  on public.collection_snapshots for insert with check (auth.uid() = user_id);

-- =============================================
-- TRIGGERS
-- =============================================

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, username)
  values (new.id, split_part(new.email, '@', 1));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Auto-update updated_at
create or replace function public.handle_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger sneakers_updated_at
  before update on public.sneakers
  for each row execute procedure public.handle_updated_at();

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

-- =============================================
-- HELPER FUNCTION: Refresh collection snapshot
-- =============================================
create or replace function public.refresh_collection_snapshot(p_user_id uuid)
returns void language plpgsql security definer as $$
begin
  insert into public.collection_snapshots (user_id, total_value, sneaker_count, snapshot_date)
  select
    p_user_id,
    coalesce(sum(current_value), 0),
    count(*),
    current_date
  from public.sneakers
  where user_id = p_user_id and is_wishlist = false
  on conflict (user_id, snapshot_date)
  do update set
    total_value = excluded.total_value,
    sneaker_count = excluded.sneaker_count;
end;
$$;
