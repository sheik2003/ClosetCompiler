// Mock clothing items data
export const items = [
  { id: 1, name: "White Blouse", category: "Tops", price: 45, color: "white", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop" },
  { id: 2, name: "Blue Jeans", category: "Bottoms", price: 60, color: "blue", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop" },
  { id: 3, name: "Beige Sandals", category: "Shoes", price: 80, color: "beige", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop" },
  { id: 4, name: "Black Leather Jacket", category: "Outerwear", price: 120, color: "black", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop" },
  { id: 5, name: "Red Summer Dress", category: "Tops", price: 55, color: "red", image: "https://images.unsplash.com/photo-1595777452964-8eb5fa0122d3?w=400&h=400&fit=crop" },
  { id: 6, name: "Gray Sweater", category: "Tops", price: 65, color: "gray", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop" },
  { id: 7, name: "White Sneakers", category: "Shoes", price: 90, color: "white", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop" },
  { id: 8, name: "Denim Shorts", category: "Bottoms", price: 40, color: "blue", image: "https://images.unsplash.com/photo-1524582642810-46d3e17d667b?w=400&h=400&fit=crop" },
  { id: 9, name: "Black Handbag", category: "Accessories", price: 75, color: "black", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop" },
  { id: 10, name: "Green Scarf", category: "Accessories", price: 25, color: "green", image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&h=400&fit=crop" },
  { id: 11, name: "Navy Blazer", category: "Outerwear", price: 110, color: "blue", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop" },
  { id: 12, name: "Pink Cardigan", category: "Tops", price: 50, color: "pink", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop" },
  { id: 13, name: "Brown Boots", category: "Shoes", price: 130, color: "brown", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop" },
  { id: 14, name: "White T-Shirt", category: "Tops", price: 20, color: "white", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop" },
  { id: 15, name: "Black Leggings", category: "Bottoms", price: 35, color: "black", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop" },
];

// Get items by category
export const getItemsByCategory = (category) => {
  return items.filter(item => item.category === category);
};

// Get all categories
export const getCategories = () => {
  return ["Tops", "Bottoms", "Outerwear", "Accessories", "Shoes"];
};

