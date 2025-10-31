-- =====================================================
-- UNIVERSAL CLOSET SCHEMA
-- =====================================================
-- Run this in Supabase Dashboard > SQL Editor
-- =====================================================

-- Shared item library (public catalog)
CREATE TABLE IF NOT EXISTS public_items (
  id BIGSERIAL PRIMARY KEY,
  uploader_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  category TEXT,
  color TEXT,
  tags TEXT[] DEFAULT '{}',
  image_url TEXT NOT NULL,
  price DECIMAL(10, 2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User's personal closet (references shared items)
CREATE TABLE IF NOT EXISTS user_closet (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  item_id BIGINT REFERENCES public_items(id) ON DELETE CASCADE,
  added_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, item_id)
);

-- Enable Row Level Security
ALTER TABLE public_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_closet ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- RLS POLICIES FOR public_items
-- =====================================================

-- Anyone can read public items
DROP POLICY IF EXISTS "Anyone can read public closet" ON public_items;
CREATE POLICY "Anyone can read public closet"
  ON public_items FOR SELECT
  USING (true);

-- Authenticated users can insert their own uploads
DROP POLICY IF EXISTS "Authenticated users can insert their own uploads" ON public_items;
CREATE POLICY "Authenticated users can insert their own uploads"
  ON public_items FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Users can update their own uploads
DROP POLICY IF EXISTS "Users can update own uploads" ON public_items;
CREATE POLICY "Users can update own uploads"
  ON public_items FOR UPDATE
  USING (auth.uid() = uploader_id);

-- Users can delete their own uploads
DROP POLICY IF EXISTS "Users can delete own uploads" ON public_items;
CREATE POLICY "Users can delete own uploads"
  ON public_items FOR DELETE
  USING (auth.uid() = uploader_id);

-- =====================================================
-- RLS POLICIES FOR user_closet
-- =====================================================

-- Users can read their own closet
DROP POLICY IF EXISTS "Users can read their own closet" ON user_closet;
CREATE POLICY "Users can read their own closet"
  ON user_closet FOR SELECT
  USING (auth.uid() = user_id);

-- Users can insert items into their own closet
DROP POLICY IF EXISTS "Users can insert items into their own closet" ON user_closet;
CREATE POLICY "Users can insert items into their own closet"
  ON user_closet FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can delete items from their own closet
DROP POLICY IF EXISTS "Users can delete items from their own closet" ON user_closet;
CREATE POLICY "Users can delete items from their own closet"
  ON user_closet FOR DELETE
  USING (auth.uid() = user_id);

-- =====================================================
-- INDEXES FOR PERFORMANCE
-- =====================================================

CREATE INDEX IF NOT EXISTS public_items_category_idx ON public_items(category);
CREATE INDEX IF NOT EXISTS public_items_created_at_idx ON public_items(created_at DESC);
CREATE INDEX IF NOT EXISTS public_items_uploader_id_idx ON public_items(uploader_id);

CREATE INDEX IF NOT EXISTS user_closet_user_id_idx ON user_closet(user_id);
CREATE INDEX IF NOT EXISTS user_closet_item_id_idx ON user_closet(item_id);
CREATE INDEX IF NOT EXISTS user_closet_user_item_idx ON user_closet(user_id, item_id);

-- =====================================================
-- UPDATE TRIGGER FOR updated_at
-- =====================================================

CREATE OR REPLACE FUNCTION update_public_items_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_public_items_updated_at ON public_items;
CREATE TRIGGER update_public_items_updated_at
  BEFORE UPDATE ON public_items
  FOR EACH ROW
  EXECUTE FUNCTION update_public_items_updated_at();

