import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";
import mongoose from "mongoose";

dotenv.config();

const sampleProducts = [
  // Electronics
  {
    name: "Wireless Noise-Cancelling Headphones",
    description: "Over-ear headphones with adaptive noise cancellation, 40-hour battery life, and premium sound quality.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    price: 179.99,
    stock: 40,
    rating: 4.8,
  },
  {
    name: "Smartwatch Pro Series",
    description: "Fitness tracking, heart-rate monitoring, and 7-day battery in a sleek aluminum case.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    price: 249.99,
    stock: 25,
    rating: 4.6,
  },
  {
    name: "Portable Bluetooth Speaker",
    description: "Compact waterproof speaker with rich bass and 12-hour playtime. Perfect for outdoors.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
    price: 59.99,
    stock: 60,
    rating: 4.5,
  },
  {
    name: "4K Action Camera",
    description: "Capture stunning 4K footage with built-in stabilization and waterproof housing up to 30m.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80",
    price: 199.99,
    stock: 18,
    rating: 4.4,
  },

  // Fashion
  {
    name: "Men's Slim Fit Denim Jacket",
    description: "Classic blue denim jacket with a modern slim fit. Perfect for layering in any season.",
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
    price: 54.99,
    stock: 35,
    rating: 4.3,
  },
  {
    name: "Women's Oversized Wool Coat",
    description: "Elegant oversized coat in soft wool blend, ideal for cold-weather styling.",
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80",
    price: 129.99,
    stock: 20,
    rating: 4.7,
  },
  {
    name: "Classic Leather Sneakers",
    description: "Minimalist leather sneakers that pair effortlessly with any outfit.",
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80",
    price: 89.99,
    stock: 50,
    rating: 4.6,
  },

  // Books
  {
    name: "Atomic Habits",
    description: "A practical guide to building good habits and breaking bad ones by James Clear.",
    category: "Books",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80",
    price: 14.99,
    stock: 100,
    rating: 4.9,
  },
  {
    name: "Sapiens: A Brief History of Humankind",
    description: "Yuval Noah Harari explores how Homo sapiens came to dominate the world.",
    category: "Books",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&q=80",
    price: 16.99,
    stock: 80,
    rating: 4.8,
  },

  // Home
  {
    name: "Ceramic Non-Stick Cookware Set",
    description: "8-piece non-stick cookware set, safe for all stovetops including induction.",
    category: "Home",
    image: "https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=600&q=80",
    price: 129.99,
    stock: 25,
    rating: 4.5,
  },
  {
    name: "Minimalist Table Lamp",
    description: "Warm ambient lighting with a sculptural ceramic base. Perfect for bedrooms.",
    category: "Home",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
    price: 44.99,
    stock: 30,
    rating: 4.4,
  },
  {
    name: "Stainless Steel French Press",
    description: "Double-walled insulated French press for café-quality coffee at home.",
    category: "Home",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    price: 39.99,
    stock: 45,
    rating: 4.7,
  },

  // Accessories
  {
    name: "Leather Wallet with RFID Blocking",
    description: "Slim genuine leather bifold wallet with RFID-blocking technology for added security.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80",
    price: 24.99,
    stock: 80,
    rating: 4.6,
  },
  {
    name: "Polarized Aviator Sunglasses",
    description: "UV400 protection with a timeless metal-frame aviator silhouette.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
    price: 49.99,
    stock: 55,
    rating: 4.5,
  },
  {
    name: "Minimalist Analog Watch",
    description: "Clean-dial analog watch with a genuine leather strap and sapphire crystal glass.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&q=80",
    price: 79.99,
    stock: 30,
    rating: 4.7,
  },

  // Beauty
  {
    name: "Vitamin C Brightening Serum",
    description: "Lightweight serum with 20% Vitamin C that brightens and evens skin tone over time.",
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80",
    price: 29.99,
    stock: 70,
    rating: 4.6,
  },
  {
    name: "Natural Bristle Makeup Brush Set",
    description: "12-piece professional brush set for flawless, streak-free makeup application.",
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80",
    price: 22.99,
    stock: 60,
    rating: 4.4,
  },

  // Fitness
  {
    name: "Yoga Mat with Carry Strap",
    description: "Extra-thick 6mm non-slip mat for yoga, pilates, and home workouts.",
    category: "Fitness",
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600&q=80",
    price: 32.99,
    stock: 55,
    rating: 4.7,
  },
  {
    name: "Adjustable Dumbbell Set",
    description: "Space-saving adjustable dumbbells from 5 to 25 lbs per hand.",
    category: "Fitness",
    image: "https://images.unsplash.com/photo-1532384748853-8f54a8f476e2?w=600&q=80",
    price: 149.99,
    stock: 20,
    rating: 4.8,
  },

  // Gaming
  {
    name: "Wireless Gaming Mouse",
    description: "Ultra-responsive wireless mouse with 25K DPI sensor and customizable RGB lighting.",
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80",
    price: 69.99,
    stock: 40,
    rating: 4.7,
  },
  {
    name: "Mechanical Gaming Keyboard",
    description: "Hot-swappable mechanical switches with per-key RGB backlighting and aluminium frame.",
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=600&q=80",
    price: 109.99,
    stock: 30,
    rating: 4.8,
  },
  {
    name: "Pro Gaming Headset",
    description: "7.1 surround sound with a noise-cancelling boom microphone for competitive gaming.",
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=600&q=80",
    price: 89.99,
    stock: 35,
    rating: 4.6,
  },
];

const seedProducts = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    console.log("Existing products cleared");
    const created = await Product.insertMany(sampleProducts);
    console.log(`${created.length} products inserted successfully`);
    process.exit(0);
  } catch (error) {
    console.error("Error seeding products:", error.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
  }
};

seedProducts();
