-- =====================================================
-- UNIVERSAL CLOSET STORAGE BUCKET SETUP
-- =====================================================
-- Run this in Supabase Dashboard > SQL Editor
-- =====================================================

-- Create the universal_closet bucket (public)
INSERT INTO storage.buckets (id, name, public)
VALUES ('universal_closet', 'universal_closet', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policy: Allow authenticated users to upload
DROP POLICY IF EXISTS "Authenticated users can upload to universal closet" ON storage.objects;
CREATE POLICY "Authenticated users can upload to universal closet"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'universal_closet' 
    AND auth.role() = 'authenticated'
  );

-- Storage Policy: Anyone can view images (public bucket)
DROP POLICY IF EXISTS "Anyone can view universal closet images" ON storage.objects;
CREATE POLICY "Anyone can view universal closet images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'universal_closet');

-- Storage Policy: Users can update their own images
DROP POLICY IF EXISTS "Users can update own universal closet images" ON storage.objects;
CREATE POLICY "Users can update own universal closet images"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'universal_closet' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

-- Storage Policy: Users can delete their own images
DROP POLICY IF EXISTS "Users can delete own universal closet images" ON storage.objects;
CREATE POLICY "Users can delete own universal closet images"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'universal_closet' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

