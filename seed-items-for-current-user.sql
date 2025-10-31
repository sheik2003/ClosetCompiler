-- Manually seed default items for your current user
-- Run this in Supabase SQL Editor

-- First, let's see what users exist
SELECT id, email, created_at FROM auth.users ORDER BY created_at DESC LIMIT 5;

-- Replace USER_ID_HERE with your actual user ID from above, or use this to get your items:
SELECT user_id, COUNT(*) as item_count FROM items GROUP BY user_id;

-- To seed items for a specific user, run this (replace 'YOUR_USER_ID' with your actual user ID):
-- You can get your user ID from the auth.users query above, or from your browser console:
-- Open browser console and run: (await supabase.auth.getUser()).data.user.id

DO $$
DECLARE
  current_user_id uuid;
  item_count integer;
BEGIN
  -- Get the most recently created user (you)
  SELECT id INTO current_user_id 
  FROM auth.users 
  ORDER BY created_at DESC 
  LIMIT 1;
  
  -- Check if user has items
  SELECT COUNT(*) INTO item_count 
  FROM items 
  WHERE user_id = current_user_id;
  
  IF item_count = 0 THEN
    -- Seed items for this user
    INSERT INTO items (user_id, name, category, color, price, image_url) VALUES
    -- TOPS
    (current_user_id, 'White Classic T-Shirt', 'Tops', 'white', 25.00, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop'),
    (current_user_id, 'Blue Denim Shirt', 'Tops', 'blue', 45.00, 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop'),
    (current_user_id, 'Gray Hoodie', 'Tops', 'gray', 65.00, 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop'),
    (current_user_id, 'Black Polo Shirt', 'Tops', 'black', 35.00, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop'),
    (current_user_id, 'Red Summer Dress', 'Tops', 'red', 55.00, 'https://images.unsplash.com/photo-1595777452964-8eb5fa0122d3?w=400&h=400&fit=crop'),
    (current_user_id, 'White Blouse', 'Tops', 'white', 48.00, 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop'),
    (current_user_id, 'Pink Cardigan', 'Tops', 'pink', 50.00, 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop'),
    -- BOTTOMS
    (current_user_id, 'Blue Jeans', 'Bottoms', 'blue', 60.00, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop'),
    (current_user_id, 'Black Leggings', 'Bottoms', 'black', 35.00, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop'),
    (current_user_id, 'Denim Shorts', 'Bottoms', 'blue', 40.00, 'https://images.unsplash.com/photo-1524582642810-46d3e17d667b?w=400&h=400&fit=crop'),
    (current_user_id, 'Khaki Chinos', 'Bottoms', 'khaki', 55.00, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop'),
    (current_user_id, 'Gray Sweatpants', 'Bottoms', 'gray', 45.00, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop'),
    -- OUTERWEAR
    (current_user_id, 'Black Leather Jacket', 'Outerwear', 'black', 120.00, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop'),
    (current_user_id, 'Navy Blazer', 'Outerwear', 'blue', 110.00, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop'),
    (current_user_id, 'Tan Trench Coat', 'Outerwear', 'tan', 150.00, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop'),
    (current_user_id, 'Gray Winter Coat', 'Outerwear', 'gray', 180.00, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop'),
    -- SHOES
    (current_user_id, 'White Sneakers', 'Shoes', 'white', 90.00, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'),
    (current_user_id, 'Black Dress Shoes', 'Shoes', 'black', 125.00, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'),
    (current_user_id, 'Brown Boots', 'Shoes', 'brown', 130.00, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'),
    (current_user_id, 'Beige Sandals', 'Shoes', 'beige', 80.00, 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop'),
    (current_user_id, 'Running Sneakers', 'Shoes', 'black', 100.00, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'),
    -- ACCESSORIES
    (current_user_id, 'Black Handbag', 'Accessories', 'black', 75.00, 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop'),
    (current_user_id, 'Leather Belt', 'Accessories', 'brown', 40.00, 'https://images.unsplash.com/photo-1624222247344-550fb60583fd?w=400&h=400&fit=crop'),
    (current_user_id, 'Green Scarf', 'Accessories', 'green', 25.00, 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&h=400&fit=crop'),
    (current_user_id, 'Silver Watch', 'Accessories', 'silver', 200.00, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop'),
    (current_user_id, 'Sunglasses', 'Accessories', 'black', 60.00, 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop');
    
    RAISE NOTICE 'Successfully seeded 29 default items for user: %', current_user_id;
  ELSE
    RAISE NOTICE 'User already has % items. Skipping seed.', item_count;
  END IF;
END $$;

-- Verify items were created
SELECT category, COUNT(*) as count 
FROM items 
WHERE user_id = (SELECT id FROM auth.users ORDER BY created_at DESC LIMIT 1)
GROUP BY category
ORDER BY category;

