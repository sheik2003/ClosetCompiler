-- Seed Default Items for New Users
-- This script creates default clothing items that can be assigned to users
-- Run this in Supabase SQL Editor after running supabase-schema.sql

-- First, let's create a function to seed items for a specific user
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

-- Create a trigger to automatically seed default items when a new user signs up
-- This runs after a profile is created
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

-- Also seed items for any existing users who don't have items yet
DO $$
DECLARE
  user_record RECORD;
BEGIN
  FOR user_record IN 
    SELECT DISTINCT id FROM auth.users
    WHERE id NOT IN (SELECT DISTINCT user_id FROM items WHERE user_id IS NOT NULL)
  LOOP
    PERFORM seed_default_items(user_record.id);
  END LOOP;
END $$;

-- Success message
DO $$
BEGIN
  RAISE NOTICE 'Default items seeding function created!';
  RAISE NOTICE 'New users will automatically get default items when they sign up.';
  RAISE NOTICE 'Existing users without items will also get default items.';
END $$;

