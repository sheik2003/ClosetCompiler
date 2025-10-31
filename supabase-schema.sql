-- Closet Compiler Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- =====================================================
-- PROFILES TABLE
-- =====================================================
create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text,
  avatar_url text,
  created_at timestamptz default now()
);

-- =====================================================
-- ITEMS TABLE (Clothing Items)
-- =====================================================
create table if not exists items (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users not null,
  name text not null,
  category text not null check (category in ('Tops', 'Bottoms', 'Outerwear', 'Accessories', 'Shoes')),
  color text,
  price numeric(10, 2),
  image_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- =====================================================
-- LOOKS TABLE (Outfit Combinations)
-- =====================================================
create table if not exists looks (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users not null,
  name text not null,
  image_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- =====================================================
-- LOOK_ITEMS TABLE (Many-to-Many: Looks <-> Items)
-- =====================================================
create table if not exists look_items (
  look_id bigint references looks on delete cascade,
  item_id bigint references items on delete cascade,
  position int default 0,
  primary key (look_id, item_id)
);

-- =====================================================
-- CALENDAR_ENTRIES TABLE (Daily Outfit Tracking)
-- =====================================================
create table if not exists calendar_entries (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users not null,
  date date not null,
  look_id bigint references looks on delete set null,
  notes text,
  created_at timestamptz default now(),
  unique (user_id, date)
);

-- =====================================================
-- PACKING_LISTS TABLE (Trip Planning)
-- =====================================================
create table if not exists packing_lists (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users not null,
  name text not null,
  cover_url text,
  notes text,
  trip_date date,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- =====================================================
-- PACKING_LIST_ITEMS TABLE (Many-to-Many: PackingLists <-> Items)
-- =====================================================
create table if not exists packing_list_items (
  list_id bigint references packing_lists on delete cascade,
  item_id bigint references items on delete cascade,
  quantity int default 1,
  primary key (list_id, item_id)
);

-- =====================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================

-- Enable RLS on all tables
alter table profiles enable row level security;
alter table items enable row level security;
alter table looks enable row level security;
alter table look_items enable row level security;
alter table calendar_entries enable row level security;
alter table packing_lists enable row level security;
alter table packing_list_items enable row level security;

-- Profiles Policies
drop policy if exists "Users can view own profile" on profiles;
create policy "Users can view own profile"
  on profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can update own profile" on profiles;
create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on profiles;
create policy "Users can insert own profile"
  on profiles for insert
  with check (auth.uid() = id);

-- Items Policies
drop policy if exists "Users can view own items" on items;
create policy "Users can view own items"
  on items for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own items" on items;
create policy "Users can insert own items"
  on items for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own items" on items;
create policy "Users can update own items"
  on items for update
  using (auth.uid() = user_id);

drop policy if exists "Users can delete own items" on items;
create policy "Users can delete own items"
  on items for delete
  using (auth.uid() = user_id);

-- Looks Policies
drop policy if exists "Users can view own looks" on looks;
create policy "Users can view own looks"
  on looks for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own looks" on looks;
create policy "Users can insert own looks"
  on looks for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own looks" on looks;
create policy "Users can update own looks"
  on looks for update
  using (auth.uid() = user_id);

drop policy if exists "Users can delete own looks" on looks;
create policy "Users can delete own looks"
  on looks for delete
  using (auth.uid() = user_id);

-- Look Items Policies (access through parent look)
drop policy if exists "Users can view own look items" on look_items;
create policy "Users can view own look items"
  on look_items for select
  using (exists (
    select 1 from looks
    where looks.id = look_items.look_id
    and looks.user_id = auth.uid()
  ));

drop policy if exists "Users can insert own look items" on look_items;
create policy "Users can insert own look items"
  on look_items for insert
  with check (exists (
    select 1 from looks
    where looks.id = look_items.look_id
    and looks.user_id = auth.uid()
  ));

drop policy if exists "Users can delete own look items" on look_items;
create policy "Users can delete own look items"
  on look_items for delete
  using (exists (
    select 1 from looks
    where looks.id = look_items.look_id
    and looks.user_id = auth.uid()
  ));

-- Calendar Entries Policies
drop policy if exists "Users can view own calendar entries" on calendar_entries;
create policy "Users can view own calendar entries"
  on calendar_entries for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own calendar entries" on calendar_entries;
create policy "Users can insert own calendar entries"
  on calendar_entries for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own calendar entries" on calendar_entries;
create policy "Users can update own calendar entries"
  on calendar_entries for update
  using (auth.uid() = user_id);

drop policy if exists "Users can delete own calendar entries" on calendar_entries;
create policy "Users can delete own calendar entries"
  on calendar_entries for delete
  using (auth.uid() = user_id);

-- Packing Lists Policies
drop policy if exists "Users can view own packing lists" on packing_lists;
create policy "Users can view own packing lists"
  on packing_lists for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own packing lists" on packing_lists;
create policy "Users can insert own packing lists"
  on packing_lists for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own packing lists" on packing_lists;
create policy "Users can update own packing lists"
  on packing_lists for update
  using (auth.uid() = user_id);

drop policy if exists "Users can delete own packing lists" on packing_lists;
create policy "Users can delete own packing lists"
  on packing_lists for delete
  using (auth.uid() = user_id);

-- Packing List Items Policies
drop policy if exists "Users can view own packing list items" on packing_list_items;
create policy "Users can view own packing list items"
  on packing_list_items for select
  using (exists (
    select 1 from packing_lists
    where packing_lists.id = packing_list_items.list_id
    and packing_lists.user_id = auth.uid()
  ));

drop policy if exists "Users can insert own packing list items" on packing_list_items;
create policy "Users can insert own packing list items"
  on packing_list_items for insert
  with check (exists (
    select 1 from packing_lists
    where packing_lists.id = packing_list_items.list_id
    and packing_lists.user_id = auth.uid()
  ));

drop policy if exists "Users can delete own packing list items" on packing_list_items;
create policy "Users can delete own packing list items"
  on packing_list_items for delete
  using (exists (
    select 1 from packing_lists
    where packing_lists.id = packing_list_items.list_id
    and packing_lists.user_id = auth.uid()
  ));

-- =====================================================
-- INDEXES FOR PERFORMANCE
-- =====================================================

create index if not exists items_user_id_idx on items(user_id);
create index if not exists items_created_at_idx on items(created_at desc);
create index if not exists items_category_idx on items(category);

create index if not exists looks_user_id_idx on looks(user_id);
create index if not exists looks_created_at_idx on looks(created_at desc);

create index if not exists calendar_entries_user_date_idx on calendar_entries(user_id, date desc);
create index if not exists calendar_entries_look_id_idx on calendar_entries(look_id);

create index if not exists packing_lists_user_id_idx on packing_lists(user_id);
create index if not exists packing_lists_trip_date_idx on packing_lists(trip_date);

-- =====================================================
-- FUNCTIONS & TRIGGERS
-- =====================================================

-- Auto-update updated_at timestamp
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists update_items_updated_at on items;
create trigger update_items_updated_at before update on items
  for each row execute function update_updated_at_column();

drop trigger if exists update_looks_updated_at on looks;
create trigger update_looks_updated_at before update on looks
  for each row execute function update_updated_at_column();

drop trigger if exists update_packing_lists_updated_at on packing_lists;
create trigger update_packing_lists_updated_at before update on packing_lists
  for each row execute function update_updated_at_column();

-- =====================================================
-- STORAGE BUCKET FOR IMAGES
-- =====================================================

-- Run this separately in Supabase Dashboard > Storage
-- Or use the SQL below if you have the right permissions:

insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do nothing;

-- Storage Policy: Allow authenticated users to upload
drop policy if exists "Authenticated users can upload images" on storage.objects;
create policy "Authenticated users can upload images"
  on storage.objects for insert
  with check (
    bucket_id = 'images' 
    and auth.role() = 'authenticated'
  );

-- Storage Policy: Anyone can view images (public bucket)
drop policy if exists "Anyone can view images" on storage.objects;
create policy "Anyone can view images"
  on storage.objects for select
  using (bucket_id = 'images');

-- Storage Policy: Users can delete their own images
drop policy if exists "Users can delete own images" on storage.objects;
create policy "Users can delete own images"
  on storage.objects for delete
  using (
    bucket_id = 'images' 
    and auth.uid()::text = (storage.foldername(name))[1]
  );

-- =====================================================
-- AUTO-SEED DEFAULT ITEMS FOR NEW USERS
-- =====================================================

-- Function to seed default items for a specific user
CREATE OR REPLACE FUNCTION seed_default_items(target_user_id uuid)
RETURNS void AS $$
BEGIN
  -- Only seed if user doesn't have any items yet
  IF NOT EXISTS (SELECT 1 FROM items WHERE user_id = target_user_id) THEN
    
    -- TOPS
    INSERT INTO items (user_id, name, category, color, price, image_url) VALUES
    (target_user_id, 'White Classic T-Shirt', 'Tops', 'white', 25.00, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop'),
    (target_user_id, 'Blue Denim Shirt', 'Tops', 'blue', 45.00, 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop'),
    (target_user_id, 'Gray Hoodie', 'Tops', 'gray', 65.00, 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop'),
    (target_user_id, 'Black Polo Shirt', 'Tops', 'black', 35.00, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop'),
    (target_user_id, 'Red Summer Dress', 'Tops', 'red', 55.00, 'https://images.unsplash.com/photo-1595777452964-8eb5fa0122d3?w=400&h=400&fit=crop'),
    (target_user_id, 'White Blouse', 'Tops', 'white', 48.00, 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop'),
    (target_user_id, 'Pink Cardigan', 'Tops', 'pink', 50.00, 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop');

    -- BOTTOMS
    INSERT INTO items (user_id, name, category, color, price, image_url) VALUES
    (target_user_id, 'Blue Jeans', 'Bottoms', 'blue', 60.00, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop'),
    (target_user_id, 'Black Leggings', 'Bottoms', 'black', 35.00, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop'),
    (target_user_id, 'Denim Shorts', 'Bottoms', 'blue', 40.00, 'https://images.unsplash.com/photo-1524582642810-46d3e17d667b?w=400&h=400&fit=crop'),
    (target_user_id, 'Khaki Chinos', 'Bottoms', 'khaki', 55.00, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop'),
    (target_user_id, 'Gray Sweatpants', 'Bottoms', 'gray', 45.00, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop');

    -- OUTERWEAR
    INSERT INTO items (user_id, name, category, color, price, image_url) VALUES
    (target_user_id, 'Black Leather Jacket', 'Outerwear', 'black', 120.00, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop'),
    (target_user_id, 'Navy Blazer', 'Outerwear', 'blue', 110.00, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop'),
    (target_user_id, 'Tan Trench Coat', 'Outerwear', 'tan', 150.00, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop'),
    (target_user_id, 'Gray Winter Coat', 'Outerwear', 'gray', 180.00, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop');

    -- SHOES
    INSERT INTO items (user_id, name, category, color, price, image_url) VALUES
    (target_user_id, 'White Sneakers', 'Shoes', 'white', 90.00, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'),
    (target_user_id, 'Black Dress Shoes', 'Shoes', 'black', 125.00, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'),
    (target_user_id, 'Brown Boots', 'Shoes', 'brown', 130.00, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'),
    (target_user_id, 'Beige Sandals', 'Shoes', 'beige', 80.00, 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop'),
    (target_user_id, 'Running Sneakers', 'Shoes', 'black', 100.00, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop');

    -- ACCESSORIES
    INSERT INTO items (user_id, name, category, color, price, image_url) VALUES
    (target_user_id, 'Black Handbag', 'Accessories', 'black', 75.00, 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop'),
    (target_user_id, 'Leather Belt', 'Accessories', 'brown', 40.00, 'https://images.unsplash.com/photo-1624222247344-550fb60583fd?w=400&h=400&fit=crop'),
    (target_user_id, 'Green Scarf', 'Accessories', 'green', 25.00, 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&h=400&fit=crop'),
    (target_user_id, 'Silver Watch', 'Accessories', 'silver', 200.00, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop'),
    (target_user_id, 'Sunglasses', 'Accessories', 'black', 60.00, 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop');

  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger function to automatically seed default items when a new profile is created
CREATE OR REPLACE FUNCTION auto_seed_default_items()
RETURNS TRIGGER AS $$
BEGIN
  PERFORM seed_default_items(NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop trigger if exists and recreate
DROP TRIGGER IF EXISTS on_profile_create_seed_items ON profiles;
CREATE TRIGGER on_profile_create_seed_items
  AFTER INSERT ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION auto_seed_default_items();

