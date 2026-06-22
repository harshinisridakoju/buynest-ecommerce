// Static demo data for Home Page showcase sections.
// The live /products page reads from MongoDB via API (seeded with seedProducts.js).

export const demoProducts = [
  // Electronics
  { id: "d1", name: "Wireless Noise-Cancelling Headphones", price: 179.99, originalPrice: 229.99, description: "Over-ear headphones with adaptive noise cancellation and 40-hour battery life.", rating: 4.8, reviews: 312, category: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80", badge: "Best Seller" },
  { id: "d2", name: "Smartwatch Pro Series", price: 249.99, originalPrice: null, description: "Fitness tracking, heart-rate monitoring, and 7-day battery in a sleek aluminum case.", rating: 4.6, reviews: 198, category: "Electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80", badge: "New" },
  { id: "d3", name: "Portable Bluetooth Speaker", price: 59.99, originalPrice: 79.99, description: "Compact waterproof speaker with rich bass and 12-hour playtime.", rating: 4.5, reviews: 421, category: "Electronics", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80", badge: "Sale" },
  { id: "d4", name: "4K Action Camera", price: 199.99, originalPrice: null, description: "Capture stunning 4K footage with built-in stabilization and waterproof housing.", rating: 4.4, reviews: 156, category: "Electronics", image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80", badge: null },
  // Fashion
  { id: "d5", name: "Men's Slim Fit Denim Jacket", price: 54.99, originalPrice: 69.99, description: "Classic blue denim jacket with a modern slim fit, perfect for layering.", rating: 4.3, reviews: 87, category: "Fashion", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80", badge: "Sale" },
  { id: "d6", name: "Women's Oversized Wool Coat", price: 129.99, originalPrice: null, description: "Elegant oversized coat in soft wool blend, ideal for cold-weather styling.", rating: 4.7, reviews: 142, category: "Fashion", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80", badge: "Trending" },
  { id: "d7", name: "Classic Leather Sneakers", price: 89.99, originalPrice: 109.99, description: "Minimalist leather sneakers that pair effortlessly with any outfit.", rating: 4.6, reviews: 264, category: "Fashion", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80", badge: "Best Seller" },
  // Books
  { id: "d8", name: "Atomic Habits", price: 14.99, originalPrice: 19.99, description: "A practical guide to building good habits and breaking bad ones, by James Clear.", rating: 4.9, reviews: 1820, category: "Books", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80", badge: "Best Seller" },
  { id: "d9", name: "Sapiens: A Brief History", price: 16.99, originalPrice: 21.99, description: "An exploration of how Homo sapiens came to dominate the world.", rating: 4.8, reviews: 1340, category: "Books", image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&q=80", badge: null },
  // Home
  { id: "d10", name: "Ceramic Non-Stick Cookware Set", price: 129.99, originalPrice: 159.99, description: "8-piece non-stick cookware set, safe for all stovetops including induction.", rating: 4.5, reviews: 203, category: "Home", image: "https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=600&q=80", badge: "Sale" },
  { id: "d11", name: "Minimalist Table Lamp", price: 44.99, originalPrice: 54.99, description: "Warm ambient lighting with a sculptural ceramic base.", rating: 4.4, reviews: 96, category: "Home", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80", badge: null },
  { id: "d12", name: "Stainless Steel French Press", price: 39.99, originalPrice: null, description: "Double-walled insulated French press for café-quality coffee at home.", rating: 4.7, reviews: 178, category: "Home", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80", badge: "New" },
  // Accessories
  { id: "d13", name: "Leather Wallet with RFID Blocking", price: 24.99, originalPrice: 34.99, description: "Slim genuine leather bifold wallet with RFID-blocking technology.", rating: 4.6, reviews: 387, category: "Accessories", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80", badge: "Best Seller" },
  { id: "d14", name: "Minimalist Analog Watch", price: 79.99, originalPrice: 99.99, description: "Clean-dial analog watch with a genuine leather strap.", rating: 4.7, reviews: 162, category: "Accessories", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&q=80", badge: "Sale" },
  { id: "d15", name: "Polarized Aviator Sunglasses", price: 49.99, originalPrice: null, description: "UV400 protection with a timeless metal-frame aviator silhouette.", rating: 4.5, reviews: 215, category: "Accessories", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80", badge: "Trending" },
  // Beauty
  { id: "d16", name: "Vitamin C Brightening Serum", price: 29.99, originalPrice: 39.99, description: "Lightweight serum that brightens and evens skin tone over time.", rating: 4.6, reviews: 540, category: "Beauty", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80", badge: "Best Seller" },
  { id: "d17", name: "Natural Bristle Makeup Brush Set", price: 22.99, originalPrice: null, description: "12-piece professional brush set for flawless application.", rating: 4.4, reviews: 189, category: "Beauty", image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80", badge: null },
  // Fitness
  { id: "d18", name: "Yoga Mat with Carry Strap", price: 32.99, originalPrice: 42.99, description: "Extra-thick non-slip mat for yoga, pilates, and home workouts.", rating: 4.7, reviews: 276, category: "Fitness", image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600&q=80", badge: "Sale" },
  { id: "d19", name: "Adjustable Dumbbell Set", price: 149.99, originalPrice: null, description: "Space-saving adjustable dumbbells, 5–25 lbs per hand.", rating: 4.8, reviews: 310, category: "Fitness", image: "https://images.unsplash.com/photo-1532384748853-8f54a8f476e2?w=600&q=80", badge: "Trending" },
  { id: "d20", name: "Premium Jump Rope", price: 18.99, originalPrice: 24.99, description: "Ball-bearing speed rope with adjustable cable, perfect for HIIT training.", rating: 4.5, reviews: 143, category: "Fitness", image: "https://images.unsplash.com/photo-1517344800994-80b20463999c?w=600&q=80", badge: "New" },
  // Gaming
  { id: "d21", name: "Wireless Gaming Mouse", price: 69.99, originalPrice: 89.99, description: "Ultra-responsive wireless mouse with 25K DPI sensor and customizable RGB lighting.", rating: 4.7, reviews: 402, category: "Gaming", image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80", badge: "Best Seller" },
  { id: "d22", name: "Mechanical Gaming Keyboard", price: 109.99, originalPrice: null, description: "Hot-swappable mechanical switches with per-key RGB backlighting.", rating: 4.8, reviews: 298, category: "Gaming", image: "https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=600&q=80", badge: "New" },
  { id: "d23", name: "Pro Gaming Headset", price: 89.99, originalPrice: 119.99, description: "7.1 surround sound with a noise-cancelling boom microphone.", rating: 4.6, reviews: 233, category: "Gaming", image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=600&q=80", badge: "Sale" },
  { id: "d24", name: "Gaming Chair Pro", price: 299.99, originalPrice: 399.99, description: "Ergonomic gaming chair with lumbar support, headrest pillow, and recline up to 180°.", rating: 4.6, reviews: 521, category: "Gaming", image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=600&q=80", badge: "Trending" },
];

export const categories = [
  { name: "Electronics", icon: "💻", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500&q=80" },
  { name: "Fashion", icon: "👗", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&q=80" },
  { name: "Books", icon: "📚", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&q=80" },
  { name: "Home", icon: "🏠", image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500&q=80" },
  { name: "Accessories", icon: "👜", image: "https://images.unsplash.com/photo-1611923134239-b9be5816e23c?w=500&q=80" },
  { name: "Beauty", icon: "💄", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&q=80" },
  { name: "Fitness", icon: "🏋️", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&q=80" },
  { name: "Gaming", icon: "🎮", image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=500&q=80" },
];

export const testimonials = [
  { id: 1, name: "Sarah Mitchell", role: "Verified Buyer", quote: "The quality exceeded my expectations and shipping was incredibly fast. This is my go-to store now.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80", rating: 5 },
  { id: 2, name: "James Carter", role: "Verified Buyer", quote: "Customer service was outstanding when I needed to exchange a size. Smooth experience from start to finish.", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&q=80", rating: 5 },
  { id: 3, name: "Priya Sharma", role: "Verified Buyer", quote: "Beautiful packaging, premium products, and prices that actually make sense. Highly recommend.", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&q=80", rating: 4 },
];

export const getFeatured = () => demoProducts.filter((p) => p.badge === "Best Seller" || p.badge === "New");
export const getTrending = () => demoProducts.filter((p) => p.badge === "Trending");
export const getBestSellers = () => demoProducts.filter((p) => p.badge === "Best Seller");
