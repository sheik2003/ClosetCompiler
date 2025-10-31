-- =====================================================
-- SEED UNIVERSAL CLOSET WITH CLOTHING ITEMS
-- =====================================================
-- This query inserts clothing items into public_items table
-- Uses placeholder images that actually work (via placeholder.com)
-- You can replace these with actual PNG URLs later
-- =====================================================

-- Option 1: Use placeholder images (works immediately, no upload needed)
INSERT INTO public_items (uploader_id, name, category, color, tags, image_url)
VALUES
  -- Tops
  (NULL, 'Oversized White Tee', 'Tops', 'white', ARRAY['basic','cotton'], 'https://via.placeholder.com/400x600/F8F8F8/333333?text=White+Tee'),
  (NULL, 'Black Turtleneck', 'Tops', 'black', ARRAY['knit','fall'], 'https://via.placeholder.com/400x600/1a1a1a/ffffff?text=Black+Turtleneck'),
  (NULL, 'Blue Oxford Shirt', 'Tops', 'blue', ARRAY['smart','cotton'], 'https://via.placeholder.com/400x600/4A90E2/ffffff?text=Blue+Oxford'),
  (NULL, 'Cream Silk Blouse', 'Tops', 'cream', ARRAY['silk','dressy'], 'https://via.placeholder.com/400x600/F5F5DC/333333?text=Cream+Blouse'),
  
  -- Bottoms
  (NULL, 'Black Slim Jeans', 'Bottoms', 'black', ARRAY['denim'], 'https://via.placeholder.com/400x600/2C2C2C/ffffff?text=Black+Jeans'),
  (NULL, 'Blue Straight Jeans', 'Bottoms', 'blue', ARRAY['denim','classic'], 'https://via.placeholder.com/400x600/4169E1/ffffff?text=Blue+Jeans'),
  (NULL, 'Beige Chinos', 'Bottoms', 'beige', ARRAY['smart-casual'], 'https://via.placeholder.com/400x600/D2B48C/333333?text=Beige+Chinos'),
  (NULL, 'Charcoal Trousers', 'Bottoms', 'charcoal', ARRAY['tailored'], 'https://via.placeholder.com/400x600/36454F/ffffff?text=Charcoal+Trousers'),
  
  -- Outerwear
  (NULL, 'Black Leather Jacket', 'Outerwear', 'black', ARRAY['biker','leather'], 'https://via.placeholder.com/400x600/1a1a1a/ffffff?text=Leather+Jacket'),
  (NULL, 'Camel Trench Coat', 'Outerwear', 'camel', ARRAY['rain','classic'], 'https://via.placeholder.com/400x600/D2691E/ffffff?text=Trench+Coat'),
  (NULL, 'Navy Blazer', 'Outerwear', 'navy', ARRAY['tailored','smart'], 'https://via.placeholder.com/400x600/001f3f/ffffff?text=Navy+Blazer'),
  (NULL, 'Grey Hoodie', 'Outerwear', 'grey', ARRAY['casual','athleisure'], 'https://via.placeholder.com/400x600/808080/ffffff?text=Grey+Hoodie'),
  
  -- Shoes
  (NULL, 'White Sneakers', 'Shoes', 'white', ARRAY['casual','leather'], 'https://via.placeholder.com/400x400/F8F8F8/333333?text=White+Sneakers'),
  (NULL, 'Black Chelsea Boots', 'Shoes', 'black', ARRAY['leather','fall'], 'https://via.placeholder.com/400x400/1a1a1a/ffffff?text=Chelsea+Boots'),
  (NULL, 'Brown Loafers', 'Shoes', 'brown', ARRAY['smart','leather'], 'https://via.placeholder.com/400x400/8B4513/ffffff?text=Brown+Loafers'),
  (NULL, 'Grey Running Shoes', 'Shoes', 'grey', ARRAY['sport','mesh'], 'https://via.placeholder.com/400x400/808080/ffffff?text=Running+Shoes'),
  
  -- Accessories
  (NULL, 'Aviator Sunglasses', 'Accessories', 'gold', ARRAY['summer'], 'https://via.placeholder.com/400x400/FFD700/333333?text=Sunglasses'),
  (NULL, 'Black Leather Belt', 'Accessories', 'black', ARRAY['leather'], 'https://via.placeholder.com/400x400/1a1a1a/ffffff?text=Belt'),
  (NULL, 'Beige Baseball Cap', 'Accessories', 'beige', ARRAY['casual'], 'https://via.placeholder.com/400x400/D2B48C/333333?text=Baseball+Cap'),
  (NULL, 'Silver Hoop Earrings', 'Accessories', 'silver', ARRAY['minimal'], 'https://via.placeholder.com/400x400/C0C0C0/333333?text=Earrings')
ON CONFLICT DO NOTHING;

-- =====================================================
-- ALTERNATIVE: If you want to use real PNG images from Supabase Storage
-- =====================================================
-- First, upload your PNG files to the universal_closet bucket at:
--   universal_closet/items/Tops/white-tee.png
--   universal_closet/items/Tops/black-turtleneck.png
--   etc.
--
-- Then run this query (replace YOUR_PROJECT_REF with your actual Supabase project reference):
--
-- INSERT INTO public_items (uploader_id, name, category, color, tags, image_url)
-- VALUES
--   (NULL, 'Oversized White Tee', 'Tops', 'white', ARRAY['basic','cotton'], 
--    'https://YOUR_PROJECT_REF.supabase.co/storage/v1/object/public/universal_closet/items/Tops/white-tee.png'),
--   ... (repeat for each item)
-- ON CONFLICT DO NOTHING;

