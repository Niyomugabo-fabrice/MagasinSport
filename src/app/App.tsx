import { useState, useEffect, useMemo, useCallback } from "react";
import {
  ShoppingCart, X, Menu, Search, Instagram, Facebook,
  Star, Plus, Minus, Trash2, MessageCircle, ArrowRight,
  CheckCircle, Heart, Phone, MapPin,
  Shield, Award, Users, Globe, Target, Zap, Truck,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────
type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
  originalPrice?: number;
  rating: number;
  reviews: number;
};
type CartItem = Product & { qty: number };
type Page = "home" | "products" | "about" | "contact";

// ─────────────────────────────────────────────────────────────────────────────
// IMAGE POOLS
// ─────────────────────────────────────────────────────────────────────────────
const IMGS = {
  jerseys: [
    "https://images.unsplash.com/photo-1577212017184-80cc0da11082?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1616124619460-ff4ed8f4683c?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1552066379-e7bfd22155c5?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1662096909714-e2f206d0a636?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1662096909687-7c64cde3524b?w=400&h=400&fit=crop&auto=format",
  ],
  balls: [
    "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1486286701208-1d58e9338013?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1543351611-58f69d7c1781?w=400&h=400&fit=crop&auto=format",
  ],
  shoes: [
    "https://images.unsplash.com/photo-1709258228137-19a8c193be39?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1611080027147-a1a0b6e05168?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1604563906225-598785ab66ca?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1631542156377-473540702434?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1726133731483-d4b8bcabeb43?w=400&h=400&fit=crop&auto=format",
  ],
  gym: [
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1544033527-b192daee1f5b?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1722925541321-f52d45b29c17?w=400&h=400&fit=crop&auto=format",
  ],
  bicycles: [
    "https://images.unsplash.com/photo-1534146789009-76ed5060ec70?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1606087492572-424ebe0f2f61?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1621122940876-2b3be129159c?w=400&h=400&fit=crop&auto=format",
  ],
  trophies: [
    "https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1705925716592-259267037a03?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1561580726-1bd7aed04eb0?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1677640724372-adb865d29aa8?w=400&h=400&fit=crop&auto=format",
  ],
  sportswear: [
    "https://images.unsplash.com/photo-1577212017184-80cc0da11082?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1552066379-e7bfd22155c5?w=400&h=400&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1662096909714-e2f206d0a636?w=400&h=400&fit=crop&auto=format",
  ],
} as const;

const img = (cat: keyof typeof IMGS, i: number): string =>
  IMGS[cat][i % IMGS[cat].length];

// ─────────────────────────────────────────────────────────────────────────────
// PRODUCTS (115 items)
// ─────────────────────────────────────────────────────────────────────────────
const PRODUCTS: Product[] = [
  // ── JERSEYS (25) ──
  { id: 1,  name: "Manchester United Home Jersey 2024/25",  category: "jerseys", price: 7500,  image: img("jerseys", 0), badge: "Hot",    rating: 4.8, reviews: 124 },
  { id: 2,  name: "Manchester City Home Jersey 2024/25",    category: "jerseys", price: 7500,  image: img("jerseys", 1),                  rating: 4.7, reviews: 98  },
  { id: 3,  name: "Chelsea FC Home Jersey 2024/25",         category: "jerseys", price: 7500,  image: img("jerseys", 2),                  rating: 4.6, reviews: 87  },
  { id: 4,  name: "Liverpool FC Home Jersey 2024/25",       category: "jerseys", price: 7500,  image: img("jerseys", 3), badge: "New",    rating: 4.9, reviews: 156 },
  { id: 5,  name: "Arsenal FC Home Jersey 2024/25",         category: "jerseys", price: 7500,  image: img("jerseys", 4),                  rating: 4.7, reviews: 112 },
  { id: 6,  name: "Real Madrid Home Jersey 2024/25",        category: "jerseys", price: 8000,  image: img("jerseys", 0), badge: "Hot",    rating: 4.9, reviews: 203 },
  { id: 7,  name: "FC Barcelona Home Jersey 2024/25",       category: "jerseys", price: 8000,  image: img("jerseys", 1),                  rating: 4.8, reviews: 178 },
  { id: 8,  name: "Atletico Madrid Home Jersey 2024/25",    category: "jerseys", price: 7500,  image: img("jerseys", 2),                  rating: 4.5, reviews: 67  },
  { id: 9,  name: "PSG Home Jersey 2024/25",                category: "jerseys", price: 8000,  image: img("jerseys", 3), badge: "New",    rating: 4.7, reviews: 143 },
  { id: 10, name: "Bayern Munich Home Jersey 2024/25",      category: "jerseys", price: 7500,  image: img("jerseys", 4),                  rating: 4.6, reviews: 89  },
  { id: 11, name: "Rwanda National Team Home Jersey",       category: "jerseys", price: 5000,  image: img("jerseys", 0), badge: "Pride",  rating: 4.9, reviews: 231 },
  { id: 12, name: "Rwanda National Team Away Jersey",       category: "jerseys", price: 5000,  image: img("jerseys", 1),                  rating: 4.8, reviews: 187 },
  { id: 13, name: "Juventus Home Jersey 2024/25",           category: "jerseys", price: 7500,  image: img("jerseys", 2),                  rating: 4.5, reviews: 76  },
  { id: 14, name: "AC Milan Home Jersey 2024/25",           category: "jerseys", price: 7500,  image: img("jerseys", 3),                  rating: 4.6, reviews: 92  },
  { id: 15, name: "Inter Milan Home Jersey 2024/25",        category: "jerseys", price: 7500,  image: img("jerseys", 4),                  rating: 4.5, reviews: 71  },
  { id: 16, name: "Borussia Dortmund Home Jersey",          category: "jerseys", price: 7000,  image: img("jerseys", 0), badge: "Sale",   rating: 4.4, reviews: 58, originalPrice: 8500 },
  { id: 17, name: "Tottenham Hotspur Home Jersey",          category: "jerseys", price: 7000,  image: img("jerseys", 1),                  rating: 4.4, reviews: 54  },
  { id: 18, name: "Manchester United Away Jersey",          category: "jerseys", price: 7000,  image: img("jerseys", 2),                  rating: 4.6, reviews: 83  },
  { id: 19, name: "Real Madrid Away Jersey 2024/25",        category: "jerseys", price: 8000,  image: img("jerseys", 3),                  rating: 4.7, reviews: 118 },
  { id: 20, name: "FC Barcelona Away Jersey 2024/25",       category: "jerseys", price: 8000,  image: img("jerseys", 4),                  rating: 4.6, reviews: 97  },
  { id: 21, name: "Newcastle United Home Jersey",           category: "jerseys", price: 7000,  image: img("jerseys", 0), badge: "New",    rating: 4.5, reviews: 62  },
  { id: 22, name: "Ajax Amsterdam Home Jersey",             category: "jerseys", price: 6500,  image: img("jerseys", 1),                  rating: 4.4, reviews: 48  },
  { id: 23, name: "Liverpool Away Jersey 2024/25",          category: "jerseys", price: 7500,  image: img("jerseys", 2),                  rating: 4.7, reviews: 103 },
  { id: 24, name: "Arsenal Away Jersey 2024/25",            category: "jerseys", price: 7000,  image: img("jerseys", 3),                  rating: 4.5, reviews: 79  },
  { id: 25, name: "PSG Away Jersey 2024/25",                category: "jerseys", price: 7500,  image: img("jerseys", 4),                  rating: 4.6, reviews: 88  },

  // ── BALLS (15) ──
  { id: 26, name: "Adidas Champions League Official Ball",  category: "balls", price: 12000, image: img("balls", 0), badge: "Premium", rating: 4.9, reviews: 167 },
  { id: 27, name: "Nike Premier League Match Ball",         category: "balls", price: 11000, image: img("balls", 1),                  rating: 4.8, reviews: 134 },
  { id: 28, name: "Adidas World Cup Telstar Ball",          category: "balls", price: 9500,  image: img("balls", 2),                  rating: 4.7, reviews: 112 },
  { id: 29, name: "Puma Future Flare Football",             category: "balls", price: 8500,  image: img("balls", 3),                  rating: 4.6, reviews: 89  },
  { id: 30, name: "Select Brillant Super Match Ball",       category: "balls", price: 10000, image: img("balls", 0), badge: "Pro",    rating: 4.8, reviews: 145 },
  { id: 31, name: "Adidas Tango Classic Training Ball",     category: "balls", price: 5000,  image: img("balls", 1), badge: "Sale",   rating: 4.5, reviews: 78, originalPrice: 6500 },
  { id: 32, name: "Nike Flight Football",                   category: "balls", price: 9000,  image: img("balls", 2),                  rating: 4.7, reviews: 121 },
  { id: 33, name: "Mitre Delta Training Football",          category: "balls", price: 4500,  image: img("balls", 3),                  rating: 4.4, reviews: 65  },
  { id: 34, name: "Futsal Pro Indoor Ball",                 category: "balls", price: 7000,  image: img("balls", 0), badge: "New",    rating: 4.6, reviews: 87  },
  { id: 35, name: "Spalding NBA Official Basketball",       category: "balls", price: 13000, image: img("balls", 1), badge: "Premium",rating: 4.9, reviews: 198 },
  { id: 36, name: "Wilson Evolution Basketball",            category: "balls", price: 11000, image: img("balls", 2),                  rating: 4.8, reviews: 156 },
  { id: 37, name: "Mikasa V200W Volleyball",                category: "balls", price: 9500,  image: img("balls", 3), badge: "Olympic",rating: 4.8, reviews: 134 },
  { id: 38, name: "Gilbert Match Rugby Ball",               category: "balls", price: 8500,  image: img("balls", 0),                  rating: 4.6, reviews: 72  },
  { id: 39, name: "Adidas Starlancer Training Ball",        category: "balls", price: 4000,  image: img("balls", 1),                  rating: 4.3, reviews: 54  },
  { id: 40, name: "Nike Pitch Team Football",               category: "balls", price: 5500,  image: img("balls", 2),                  rating: 4.5, reviews: 83  },

  // ── SHOES (20) ──
  { id: 41, name: "Nike Mercurial Vapor 16 Elite FG",       category: "shoes", price: 25000, image: img("shoes", 0), badge: "Premium",    rating: 4.9, reviews: 245 },
  { id: 42, name: "Adidas Predator 24 Elite FG",            category: "shoes", price: 23000, image: img("shoes", 1), badge: "Hot",        rating: 4.8, reviews: 198 },
  { id: 43, name: "Puma King Ultimate FG",                  category: "shoes", price: 22000, image: img("shoes", 2),                      rating: 4.7, reviews: 167 },
  { id: 44, name: "Nike Phantom GX 2 Elite FG",             category: "shoes", price: 24000, image: img("shoes", 3), badge: "New",        rating: 4.8, reviews: 187 },
  { id: 45, name: "Adidas Copa Pure 2 Elite FG",            category: "shoes", price: 21000, image: img("shoes", 4),                      rating: 4.7, reviews: 143 },
  { id: 46, name: "Nike Air Max SC Casual Sneakers",        category: "shoes", price: 18000, image: img("shoes", 0),                      rating: 4.6, reviews: 234 },
  { id: 47, name: "Adidas Ultraboost 24 Running",           category: "shoes", price: 22000, image: img("shoes", 1), badge: "Best Seller",rating: 4.9, reviews: 312 },
  { id: 48, name: "Nike Air Force 1 Classic White",         category: "shoes", price: 16000, image: img("shoes", 2), badge: "Classic",    rating: 4.8, reviews: 456 },
  { id: 49, name: "Puma Future 7 Ultimate FG",              category: "shoes", price: 20000, image: img("shoes", 3),                      rating: 4.6, reviews: 123 },
  { id: 50, name: "Adidas X Crazyfast.1 FG",                category: "shoes", price: 23000, image: img("shoes", 4), badge: "New",        rating: 4.8, reviews: 178 },
  { id: 51, name: "Nike React Infinity Run Flyknit 4",      category: "shoes", price: 19000, image: img("shoes", 0),                      rating: 4.7, reviews: 189 },
  { id: 52, name: "Asics Gel-Nimbus 25 Running",            category: "shoes", price: 18000, image: img("shoes", 1),                      rating: 4.8, reviews: 145 },
  { id: 53, name: "New Balance Fresh Foam X 1080",          category: "shoes", price: 20000, image: img("shoes", 2),                      rating: 4.7, reviews: 132 },
  { id: 54, name: "Adidas Gazelle Casual Sneakers",         category: "shoes", price: 14000, image: img("shoes", 3), badge: "Sale",       rating: 4.6, reviews: 298, originalPrice: 17000 },
  { id: 55, name: "Nike Dunk Low Retro",                    category: "shoes", price: 15000, image: img("shoes", 4), badge: "Hot",        rating: 4.8, reviews: 387 },
  { id: 56, name: "Mizuno Wave Rider 27 Running",           category: "shoes", price: 17000, image: img("shoes", 0),                      rating: 4.6, reviews: 112 },
  { id: 57, name: "Nike Free Run 5.0 Lightweight",          category: "shoes", price: 14000, image: img("shoes", 1),                      rating: 4.5, reviews: 156 },
  { id: 58, name: "Puma Suede Classic Casual",              category: "shoes", price: 12000, image: img("shoes", 2), badge: "Classic",    rating: 4.7, reviews: 234 },
  { id: 59, name: "Under Armour HOVR Phantom 3",            category: "shoes", price: 18000, image: img("shoes", 3),                      rating: 4.6, reviews: 98  },
  { id: 60, name: "Adidas Runfalcon 3.0 Training",          category: "shoes", price: 9000,  image: img("shoes", 4), badge: "Value",      rating: 4.4, reviews: 201 },

  // ── GYM EQUIPMENT (20) ──
  { id: 61, name: "Pro Dumbbell Set 5–25kg (10 Pairs)",     category: "gym", price: 85000,  image: img("gym", 0), badge: "Best Value",  rating: 4.9, reviews: 234 },
  { id: 62, name: "Olympic Barbell Set 20kg + Plates",      category: "gym", price: 65000,  image: img("gym", 1), badge: "Premium",     rating: 4.8, reviews: 187 },
  { id: 63, name: "Wall Mount Pull-up Bar Steel",           category: "gym", price: 15000,  image: img("gym", 2),                       rating: 4.7, reviews: 145 },
  { id: 64, name: "Resistance Bands Pro Set (5 Levels)",    category: "gym", price: 5000,   image: img("gym", 3), badge: "Popular",     rating: 4.8, reviews: 312 },
  { id: 65, name: "Premium Yoga Mat 6mm Non-Slip",          category: "gym", price: 8000,   image: img("gym", 0),                       rating: 4.7, reviews: 267 },
  { id: 66, name: "Speed Jump Rope Professional",           category: "gym", price: 3500,   image: img("gym", 1),                       rating: 4.6, reviews: 198 },
  { id: 67, name: "Kettlebell Cast Iron 16kg",              category: "gym", price: 18000,  image: img("gym", 2),                       rating: 4.8, reviews: 156 },
  { id: 68, name: "Adjustable Weight Bench Pro",            category: "gym", price: 45000,  image: img("gym", 3), badge: "Best Seller", rating: 4.9, reviews: 289 },
  { id: 69, name: "Folding Treadmill Electric",             category: "gym", price: 180000, image: img("gym", 0), badge: "Premium",     rating: 4.7, reviews: 143 },
  { id: 70, name: "Magnetic Exercise Bike Indoor",          category: "gym", price: 120000, image: img("gym", 1), badge: "Hot",         rating: 4.8, reviews: 178 },
  { id: 71, name: "Ab Roller Wheel Pro",                    category: "gym", price: 4500,   image: img("gym", 2),                       rating: 4.5, reviews: 234 },
  { id: 72, name: "Push-up Handles Ergonomic",              category: "gym", price: 3500,   image: img("gym", 3),                       rating: 4.6, reviews: 187 },
  { id: 73, name: "EVA Foam Roller High Density",           category: "gym", price: 6000,   image: img("gym", 0),                       rating: 4.7, reviews: 156 },
  { id: 74, name: "Medicine Ball Rubber 6kg",               category: "gym", price: 12000,  image: img("gym", 1),                       rating: 4.6, reviews: 123 },
  { id: 75, name: "Battle Rope 10m x 38mm",                 category: "gym", price: 25000,  image: img("gym", 2), badge: "Pro",         rating: 4.8, reviews: 98  },
  { id: 76, name: "TRX Suspension Trainer Complete",        category: "gym", price: 35000,  image: img("gym", 3),                       rating: 4.7, reviews: 145 },
  { id: 77, name: "Boxing Gloves Leather 12oz",             category: "gym", price: 15000,  image: img("gym", 0), badge: "New",         rating: 4.8, reviews: 167 },
  { id: 78, name: "Heavy Punching Bag 70kg",                category: "gym", price: 55000,  image: img("gym", 1), badge: "Premium",     rating: 4.7, reviews: 112 },
  { id: 79, name: "Hex Dumbbell Set 2–10kg Neoprene",       category: "gym", price: 28000,  image: img("gym", 2),                       rating: 4.6, reviews: 198 },
  { id: 80, name: "Power Rack Squat Stand Heavy Duty",      category: "gym", price: 95000,  image: img("gym", 3), badge: "Pro",         rating: 4.9, reviews: 87  },

  // ── BICYCLES (10) ──
  { id: 81, name: "Mountain Bike 29\" Shimano 21-Speed",    category: "bicycles", price: 150000, image: img("bicycles", 0), badge: "Best Seller", rating: 4.8, reviews: 234 },
  { id: 82, name: "Road Bike Carbon Frame 700c",            category: "bicycles", price: 280000, image: img("bicycles", 1), badge: "Premium",     rating: 4.9, reviews: 156 },
  { id: 83, name: "City Bike Urban Comfort 7-Speed",        category: "bicycles", price: 95000,  image: img("bicycles", 2),                       rating: 4.6, reviews: 187 },
  { id: 84, name: "Kids Mountain Bike 20\" Alloy",          category: "bicycles", price: 65000,  image: img("bicycles", 3), badge: "Popular",     rating: 4.7, reviews: 145 },
  { id: 85, name: "BMX Freestyle Street Bike",              category: "bicycles", price: 85000,  image: img("bicycles", 0), badge: "Hot",         rating: 4.7, reviews: 112 },
  { id: 86, name: "Electric Bicycle 250W Li-Ion Battery",   category: "bicycles", price: 350000, image: img("bicycles", 1), badge: "New",         rating: 4.8, reviews: 89  },
  { id: 87, name: "Folding Bike Compact 20\" 6-Speed",      category: "bicycles", price: 120000, image: img("bicycles", 2),                       rating: 4.6, reviews: 134 },
  { id: 88, name: "Hybrid Bike Comfort 28\" 21-Speed",      category: "bicycles", price: 110000, image: img("bicycles", 3),                       rating: 4.7, reviews: 167 },
  { id: 89, name: "Racing Bike Drop Handlebar 21-Speed",    category: "bicycles", price: 130000, image: img("bicycles", 0),                       rating: 4.6, reviews: 98  },
  { id: 90, name: "Mountain Bike 26\" Entry Level",         category: "bicycles", price: 85000,  image: img("bicycles", 1), badge: "Value",       rating: 4.5, reviews: 201 },

  // ── TROPHIES (10) ──
  { id: 91,  name: "Gold Champion Trophy 30cm",             category: "trophies", price: 8000,  image: img("trophies", 0), badge: "Premium", rating: 4.9, reviews: 87  },
  { id: 92,  name: "Silver Runner-Up Trophy 25cm",          category: "trophies", price: 6500,  image: img("trophies", 1),                   rating: 4.7, reviews: 65  },
  { id: 93,  name: "Crystal Football Award",                category: "trophies", price: 12000, image: img("trophies", 2), badge: "Luxury",  rating: 4.9, reviews: 43  },
  { id: 94,  name: "Football Champion Trophy Large",        category: "trophies", price: 9000,  image: img("trophies", 3),                   rating: 4.8, reviews: 76  },
  { id: 95,  name: "Gold Medals Set of 10",                 category: "trophies", price: 7000,  image: img("trophies", 0),                   rating: 4.7, reviews: 98  },
  { id: 96,  name: "Sports Medal Premium Gold",             category: "trophies", price: 1500,  image: img("trophies", 1),                   rating: 4.8, reviews: 134 },
  { id: 97,  name: "Sports Medal Premium Silver",           category: "trophies", price: 1200,  image: img("trophies", 2),                   rating: 4.7, reviews: 112 },
  { id: 98,  name: "Sports Medal Bronze",                   category: "trophies", price: 1000,  image: img("trophies", 3),                   rating: 4.6, reviews: 89  },
  { id: 99,  name: "Trophy Cup Gold Large Engraved",        category: "trophies", price: 11000, image: img("trophies", 0), badge: "Premium", rating: 4.9, reviews: 56  },
  { id: 100, name: "Team Award Plaque Personalized",        category: "trophies", price: 5000,  image: img("trophies", 1), badge: "Custom",  rating: 4.8, reviews: 78  },

  // ── SPORTSWEAR (15) ──
  { id: 101, name: "Dri-Fit Training T-Shirt Pro",          category: "sportswear", price: 3500,  image: img("sportswear", 0), badge: "Popular",     rating: 4.7, reviews: 234 },
  { id: 102, name: "Quick-Dry Sports Shorts",               category: "sportswear", price: 3000,  image: img("sportswear", 1),                        rating: 4.6, reviews: 187 },
  { id: 103, name: "Compression Training Leggings",         category: "sportswear", price: 6000,  image: img("sportswear", 2), badge: "New",          rating: 4.8, reviews: 145 },
  { id: 104, name: "Track Jacket Zip-Up",                   category: "sportswear", price: 7500,  image: img("sportswear", 3),                        rating: 4.6, reviews: 123 },
  { id: 105, name: "Sports Hoodie Fleece Lined",            category: "sportswear", price: 9000,  image: img("sportswear", 4), badge: "Best Seller",  rating: 4.8, reviews: 289 },
  { id: 106, name: "Sports Socks Pro Pack x3 Pairs",        category: "sportswear", price: 2000,  image: img("sportswear", 0),                        rating: 4.7, reviews: 312 },
  { id: 107, name: "Goalkeeper Gloves Pro Level 5",         category: "sportswear", price: 8000,  image: img("sportswear", 1), badge: "Pro",          rating: 4.8, reviews: 98  },
  { id: 108, name: "Shin Guards Pro Carbon Fiber",          category: "sportswear", price: 5000,  image: img("sportswear", 2),                        rating: 4.7, reviews: 156 },
  { id: 109, name: "Ankle Support Brace Adjustable",        category: "sportswear", price: 3500,  image: img("sportswear", 3),                        rating: 4.6, reviews: 134 },
  { id: 110, name: "Water Bottle BPA-Free 750ml",           category: "sportswear", price: 2500,  image: img("sportswear", 4),                        rating: 4.8, reviews: 234 },
  { id: 111, name: "Sports Cap Dry-Fit Adjustable",         category: "sportswear", price: 2000,  image: img("sportswear", 0),                        rating: 4.6, reviews: 178 },
  { id: 112, name: "Sports Gym Bag Large 40L",              category: "sportswear", price: 12000, image: img("sportswear", 1), badge: "Hot",          rating: 4.8, reviews: 198 },
  { id: 113, name: "Knee Support Brace Neoprene",           category: "sportswear", price: 4500,  image: img("sportswear", 2),                        rating: 4.7, reviews: 145 },
  { id: 114, name: "Compression Arm Sleeves UV50+",         category: "sportswear", price: 2500,  image: img("sportswear", 3),                        rating: 4.6, reviews: 112 },
  { id: 115, name: "Sports Headband Moisture-Wicking",      category: "sportswear", price: 1500,  image: img("sportswear", 4),                        rating: 4.5, reviews: 167 },
];

// ─────────────────────────────────────────────────────────────────────────────
// UTILITIES
// ─────────────────────────────────────────────────────────────────────────────
const fmtPrice = (n: number) => `${n.toLocaleString()} RWF`;

const BADGE_COLOR: Record<string, string> = {
  "Hot": "bg-orange-500",
  "New": "bg-emerald-500",
  "Sale": "bg-red-500",
  "Premium": "bg-purple-600",
  "Pride": "bg-blue-700",
  "Best Seller": "bg-rose-500",
  "Classic": "bg-gray-700",
  "Value": "bg-teal-600",
  "Popular": "bg-pink-500",
  "Pro": "bg-indigo-600",
  "Olympic": "bg-blue-500",
  "Luxury": "bg-yellow-600",
  "Custom": "bg-cyan-600",
  "Best Value": "bg-green-600",
};

const badgeClass = (b: string) => BADGE_COLOR[b] ?? "bg-blue-600";

// ─────────────────────────────────────────────────────────────────────────────
// STAR RATING
// ─────────────────────────────────────────────────────────────────────────────
function Stars({ r }: { r: number }) {
  return (
    <div className="flex gap-px">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} size={11}
          className={i <= Math.floor(r) ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200"} />
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PRODUCT CARD
// ─────────────────────────────────────────────────────────────────────────────
function ProductCard({ p, onAdd }: { p: Product; onAdd: (p: Product) => void }) {
  const [added, setAdded] = useState(false);
  const [wish, setWish] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAdd(p);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const waMsg = encodeURIComponent(
    `Hello Magasin Sport Class!\n\nI'd like to order:\n• ${p.name}\nPrice: ${fmtPrice(p.price)}\n\nPlease confirm availability.`
  );

  return (
    <div className="group relative bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
      {p.badge && (
        <span className={`absolute top-3 left-3 z-10 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wide ${badgeClass(p.badge)}`}>
          {p.badge}
        </span>
      )}
      <button
        onClick={e => { e.stopPropagation(); setWish(!wish); }}
        className="absolute top-3 right-3 z-10 w-7 h-7 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm"
      >
        <Heart size={13} className={wish ? "fill-red-500 text-red-500" : "text-gray-400"} />
      </button>

      <div className="relative overflow-hidden bg-gray-100 h-48">
        <img
          src={p.image}
          alt={p.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {p.originalPrice && (
          <div className="absolute bottom-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            -{Math.round((1 - p.price / p.originalPrice) * 100)}%
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center gap-1.5 mb-1.5">
          <Stars r={p.rating} />
          <span className="text-xs text-gray-400">({p.reviews})</span>
        </div>
        <h3 className="text-sm font-semibold text-gray-800 leading-tight mb-2.5 line-clamp-2">{p.name}</h3>
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-base font-black text-gray-900">{fmtPrice(p.price)}</span>
          {p.originalPrice && (
            <span className="text-xs text-gray-400 line-through">{fmtPrice(p.originalPrice)}</span>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleAdd}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 ${
              added
                ? "bg-green-500 text-white scale-95"
                : "bg-blue-700 hover:bg-blue-800 text-white active:scale-95"
            }`}
          >
            {added
              ? <><CheckCircle size={13} /> Added!</>
              : <><ShoppingCart size={13} /> Add to Cart</>}
          </button>
          <a
            href={`https://wa.me/250788560045?text=${waMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            title="Order via WhatsApp"
            className="w-10 h-10 bg-green-500 hover:bg-green-600 rounded-xl flex items-center justify-center transition-colors flex-shrink-0"
          >
            <MessageCircle size={16} className="text-white" />
          </a>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CART SIDEBAR
// ─────────────────────────────────────────────────────────────────────────────
function CartSidebar({
  cart, onClose, onRemove, onQty,
}: {
  cart: CartItem[];
  onClose: () => void;
  onRemove: (id: number) => void;
  onQty: (id: number, delta: number) => void;
}) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  const waOrder = encodeURIComponent(
    `Hello Magasin Sport Class!\n\nI'd like to order:\n\n` +
    cart.map(i => `• ${i.name} x${i.qty} = ${fmtPrice(i.price * i.qty)}`).join("\n") +
    `\n\nTotal: ${fmtPrice(total)}\n\nPlease confirm and advise on delivery.`
  );

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white z-50 flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div>
            <h2 className="font-black text-gray-900 text-lg uppercase tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
              Cart
            </h2>
            <p className="text-sm text-gray-400">{count} item{count !== 1 ? "s" : ""}</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
            <X size={18} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center">
              <ShoppingCart size={32} className="text-blue-300" />
            </div>
            <p className="text-gray-500 font-medium">Your cart is empty</p>
            <button onClick={onClose} className="px-6 py-2.5 bg-blue-700 text-white rounded-xl font-bold text-sm hover:bg-blue-800 transition-colors">
              Browse Products
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.map(item => (
                <div key={item.id} className="flex gap-3 bg-gray-50 rounded-xl p-3">
                  <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover bg-gray-200 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800 line-clamp-2 leading-snug">{item.name}</p>
                    <p className="text-sm font-black text-blue-700 mt-1">{fmtPrice(item.price)}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <button onClick={() => onQty(item.id, -1)} className="w-6 h-6 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors">
                        <Minus size={10} />
                      </button>
                      <span className="text-sm font-bold w-5 text-center">{item.qty}</span>
                      <button onClick={() => onQty(item.id, 1)} className="w-6 h-6 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors">
                        <Plus size={10} />
                      </button>
                    </div>
                  </div>
                  <button onClick={() => onRemove(item.id)} className="text-gray-300 hover:text-red-500 transition-colors self-start mt-1">
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>

            <div className="p-5 border-t border-gray-100 space-y-3 bg-white">
              <div className="flex items-center justify-between">
                <span className="text-gray-500 font-medium">Total</span>
                <span className="text-xl font-black text-gray-900">{fmtPrice(total)}</span>
              </div>
              <a
                href={`https://wa.me/250788560045?text=${waOrder}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-wide transition-colors"
              >
                <MessageCircle size={18} />
                Order via WhatsApp
              </a>
              <p className="text-xs text-gray-400 text-center">Opens WhatsApp with your full order</p>
            </div>
          </>
        )}
      </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// NAVBAR
// ─────────────────────────────────────────────────────────────────────────────
function Navbar({
  page, setPage, cartCount, onCartOpen, search, setSearch,
}: {
  page: Page;
  setPage: (p: Page) => void;
  cartCount: number;
  onCartOpen: () => void;
  search: string;
  setSearch: (s: string) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links: { label: string; id: Page }[] = [
    { label: "Home", id: "home" },
    { label: "About Us", id: "about" },
    { label: "Products", id: "products" },
    { label: "Contact Us", id: "contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
      scrolled ? "bg-white/96 backdrop-blur-md shadow-md" : "bg-white border-b border-gray-100"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3">
        {/* Logo */}
        <button
  onClick={() => setPage("home")}
  className="flex items-center flex-shrink-0"
>
  <img
    src="/logo.png"
    alt="MSC Logo"
    className="w-26 h-26 object-contain"
  />
</button>
        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-0.5">
          {links.map(l => (
            <button
              key={l.id}
              onClick={() => setPage(l.id)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                page === l.id
                  ? "bg-blue-700 text-white"
                  : "text-gray-600 hover:text-blue-700 hover:bg-blue-50"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1.5">
          {/* Desktop search */}
          <div className={`hidden md:flex items-center transition-all duration-300 overflow-hidden ${searchOpen ? "w-52" : "w-9"}`}>
            {searchOpen ? (
              <div className="flex items-center w-full bg-gray-100 rounded-xl px-3 py-2 gap-2">
                <Search size={14} className="text-gray-400 flex-shrink-0" />
                <input
                  autoFocus
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === "Enter") { setPage("products"); }
                    if (e.key === "Escape") { setSearchOpen(false); setSearch(""); }
                  }}
                  placeholder="Search products..."
                  className="bg-transparent text-sm w-full outline-none text-gray-700 placeholder-gray-400"
                />
                <button onClick={() => { setSearchOpen(false); setSearch(""); }}>
                  <X size={14} className="text-gray-400 hover:text-gray-600" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="w-9 h-9 rounded-xl hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <Search size={18} className="text-gray-600" />
              </button>
            )}
          </div>

          {/* Cart */}
          <button
            onClick={onCartOpen}
            className="relative w-9 h-9 rounded-xl hover:bg-gray-100 flex items-center justify-center transition-colors"
          >
            <ShoppingCart size={18} className="text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-5 h-5 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center px-1">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </button>

          {/* Mobile burger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-9 h-9 rounded-xl hover:bg-gray-100 flex items-center justify-center transition-colors"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-1 shadow-lg">
          {links.map(l => (
            <button
              key={l.id}
              onClick={() => { setPage(l.id); setMenuOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                page === l.id ? "bg-blue-700 text-white" : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              {l.label}
            </button>
          ))}
          <div className="flex items-center bg-gray-100 rounded-xl px-3 py-2.5 gap-2 mt-2">
            <Search size={14} className="text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") { setPage("products"); setMenuOpen(false); } }}
              placeholder="Search products..."
              className="bg-transparent text-sm w-full outline-none text-gray-700 placeholder-gray-400"
            />
          </div>
        </div>
      )}
    </nav>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────────────────────────────────────
function Footer({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <footer className="bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 bg-blue-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-xs">MSC</span>
              </div>
              <div>
                <div className="font-black text-white text-sm uppercase" style={{ fontFamily: "var(--font-display)" }}>Magasin Sport</div>
                <div className="text-[10px] font-bold text-red-400 uppercase tracking-[0.2em]">Class</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Rwanda&apos;s premier sports retail brand. Quality gear for every athlete.
            </p>
            <div className="flex gap-2">
              <a href="https://www.instagram.com/magasinsportclass/" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-800 hover:bg-pink-600 rounded-xl flex items-center justify-center transition-colors">
                <Instagram size={16} />
              </a>
              <a href="https://www.facebook.com/profile.php?id=100023688762460&locale=en_GB" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-800 hover:bg-blue-600 rounded-xl flex items-center justify-center transition-colors">
                <Facebook size={16} />
              </a>
              <a href="https://wa.me/250788560045" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-800 hover:bg-green-600 rounded-xl flex items-center justify-center transition-colors">
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-black text-white mb-4 text-xs uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-2.5">
              {([["home", "Home"], ["products", "Products"], ["about", "About Us"], ["contact", "Contact Us"]] as [Page, string][]).map(([id, label]) => (
                <li key={id}>
                  <button onClick={() => setPage(id)} className="text-sm text-gray-400 hover:text-white transition-colors">{label}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-black text-white mb-4 text-xs uppercase tracking-widest">Categories</h4>
            <ul className="space-y-2.5">
              {["Jerseys", "Balls", "Shoes", "Gym Equipment", "Bicycles", "Trophies & Cups", "Sportswear"].map(c => (
                <li key={c}>
                  <button onClick={() => setPage("products")} className="text-sm text-gray-400 hover:text-white transition-colors">{c}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-black text-white mb-4 text-xs uppercase tracking-widest">Contact</h4>
            <ul className="space-y-3 mb-5">
              <li className="flex items-center gap-2.5 text-sm text-gray-400">
                <Phone size={14} className="text-blue-400 flex-shrink-0" />
                <a href="https://wa.me/250788560045" className="hover:text-white transition-colors">+250 788 560 045</a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-gray-400">
                <MapPin size={14} className="text-blue-400 flex-shrink-0" />
                <span>Kigali, Rwanda</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-gray-400">
                <Globe size={14} className="text-blue-400 flex-shrink-0" />
                <span>Mon–Sat: 8am–8pm</span>
              </li>
            </ul>
            <a href="https://wa.me/250788560045" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-colors">
              <MessageCircle size={14} /> Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <span>© 2024 Magasin Sport Class. All rights reserved.</span>
          <span>Made with ❤️ in Rwanda</span>
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FLOATING WHATSAPP BUTTON
// ─────────────────────────────────────────────────────────────────────────────
function FloatingWA() {
  return (
    <a
      href="https://wa.me/250788560045"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-30 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:shadow-green-500/40 transition-all duration-200 hover:scale-105 active:scale-95"
    >
      <MessageCircle size={26} />
    </a>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HOME PAGE
// ─────────────────────────────────────────────────────────────────────────────
function HomePage({ onAdd, setPage }: { onAdd: (p: Product) => void; setPage: (p: Page) => void }) {
  const featured = useMemo(() =>
    PRODUCTS.filter(p => ["Hot", "Best Seller", "Premium", "Pride"].includes(p.badge ?? "")).slice(0, 8),
    []
  );

  const homeCats = [
    { id: "jerseys",   label: "Jerseys",     img: IMGS.jerseys[0],   count: 25 },
    { id: "balls",     label: "Balls",       img: IMGS.balls[0],     count: 15 },
    { id: "shoes",     label: "Shoes",       img: IMGS.shoes[0],     count: 20 },
    { id: "gym",       label: "Gym",         img: IMGS.gym[0],       count: 20 },
    { id: "bicycles",  label: "Bicycles",    img: IMGS.bicycles[0],  count: 10 },
    { id: "trophies",  label: "Trophies",    img: IMGS.trophies[0],  count: 10 },
  ];

  const testimonials = [
    {
      name: "Jean-Claude M.", loc: "Kigali",
      text: "Amazing quality jerseys! Got my Liverpool kit and it looks exactly like the original. Fast WhatsApp response.",
      r: 5,
    },
    {
      name: "Amina R.", loc: "Musanze",
      text: "Bought gym equipment for my home gym. Great prices and the delivery was quick. Will definitely order again!",
      r: 5,
    },
    {
      name: "Patrick K.", loc: "Huye",
      text: "Best sports shop in Rwanda. Ordered a mountain bike and trophies for our tournament. Everyone was impressed!",
      r: 5,
    },
  ];

  return (
    <main>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-blue-950">
        <img
          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1800&h=900&fit=crop&auto=format"
          alt="Sports action"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-950/75 to-blue-950/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-transparent to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-20 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-7">
              <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-semibold">#1 Sports Store in Rwanda</span>
            </div>

            <h1
              className="text-6xl sm:text-7xl lg:text-8xl font-black text-white leading-none mb-6 uppercase"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}
            >
              GEAR UP<br />FOR
              <span className="text-yellow-400"> GREATNESS</span>
            </h1>

            <p className="text-lg text-blue-100/90 leading-relaxed mb-10 max-w-xl">
              Premium jerseys, shoes, gym equipment, bicycles, and more. Order instantly via WhatsApp — delivered anywhere in Rwanda.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setPage("products")}
                className="px-8 py-4 bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-black text-sm rounded-2xl transition-all duration-200 hover:shadow-xl hover:shadow-yellow-400/30 active:scale-95 uppercase tracking-wide"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Shop Now <ArrowRight size={16} className="inline ml-1" />
              </button>
              <a
                href="https://wa.me/250788560045"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-bold text-sm rounded-2xl transition-all duration-200 flex items-center gap-2.5"
              >
                <MessageCircle size={18} />
                Order via WhatsApp
              </a>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-8 mt-14 pt-8 border-t border-white/15">
              {[
                { n: "115+", l: "Products" },
                { n: "500+", l: "Customers" },
                { n: "7",    l: "Categories" },
                { n: "4.8★", l: "Average Rating" },
              ].map(s => (
                <div key={s.l}>
                  <div className="text-2xl font-black text-yellow-400" style={{ fontFamily: "var(--font-display)" }}>{s.n}</div>
                  <div className="text-xs text-blue-300 font-medium mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-blue-700 font-bold text-xs uppercase tracking-widest mb-2">Browse</p>
              <h2 className="text-3xl font-black text-gray-900 uppercase" style={{ fontFamily: "var(--font-display)" }}>Shop by Category</h2>
            </div>
            <button onClick={() => setPage("products")} className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors">
              View All <ArrowRight size={15} />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {homeCats.map(c => (
              <button
                key={c.id}
                onClick={() => setPage("products")}
                className="group relative rounded-2xl overflow-hidden bg-gray-200 aspect-square hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <img src={c.img} alt={c.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 text-left">
                  <p className="text-white font-black text-sm uppercase leading-tight" style={{ fontFamily: "var(--font-display)" }}>{c.label}</p>
                  <p className="text-white/60 text-xs">{c.count} items</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEST SELLERS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-red-500 font-bold text-xs uppercase tracking-widest mb-2">Top Picks</p>
              <h2 className="text-3xl font-black text-gray-900 uppercase" style={{ fontFamily: "var(--font-display)" }}>Best Sellers</h2>
            </div>
            <button onClick={() => setPage("products")} className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors">
              All Products <ArrowRight size={15} />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {featured.map(p => <ProductCard key={p.id} p={p} onAdd={onAdd} />)}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-20 bg-blue-700">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-blue-300 font-bold text-xs uppercase tracking-widest mb-2">Our Edge</p>
            <h2 className="text-3xl font-black text-white uppercase" style={{ fontFamily: "var(--font-display)" }}>Why Choose Magasin Sport Class?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <Award size={26} />, title: "Premium Quality", text: "Authentic gear from top brands. Every product quality-checked." },
              { icon: <MessageCircle size={26} />, title: "WhatsApp Orders", text: "Order in seconds via WhatsApp. Personal, fast, and easy." },
              { icon: <Truck size={26} />, title: "Rwanda Delivery", text: "Delivering to all provinces. Fast shipping straight to your door." },
              { icon: <Shield size={26} />, title: "Trusted Store", text: "500+ satisfied customers across Rwanda trust us for their sports needs." },
            ].map(f => (
              <div key={f.title} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/15 hover:bg-white/15 transition-colors">
                <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center mb-4 text-blue-900">
                  {f.icon}
                </div>
                <h3 className="font-black text-white text-base mb-2 uppercase" style={{ fontFamily: "var(--font-display)" }}>{f.title}</h3>
                <p className="text-blue-200 text-sm leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROMO BANNER ── */}
      <section className="py-14 bg-red-600">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-red-200 font-bold text-xs uppercase tracking-widest mb-1">Special Service</p>
            <h2 className="text-3xl font-black text-white uppercase" style={{ fontFamily: "var(--font-display)" }}>
              Custom Orders &amp; Bulk Pricing Available!
            </h2>
            <p className="text-red-100 text-sm mt-1.5">
              Team jerseys, tournament trophies, gym setups — we handle large orders with special rates.
            </p>
          </div>
          <a
            href="https://wa.me/250788560045"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-2.5 bg-white text-red-600 font-black px-7 py-4 rounded-2xl hover:bg-red-50 transition-colors uppercase tracking-wide text-sm"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <MessageCircle size={18} />
            Chat Now
          </a>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-blue-700 font-bold text-xs uppercase tracking-widest mb-2">Reviews</p>
            <h2 className="text-3xl font-black text-gray-900 uppercase" style={{ fontFamily: "var(--font-display)" }}>What Customers Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.r }).map((_, j) => (
                    <Star key={j} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center text-white font-black text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{t.name}</p>
                    <p className="text-xs text-gray-400 flex items-center gap-1">
                      <MapPin size={10} /> {t.loc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PRODUCTS PAGE
// ─────────────────────────────────────────────────────────────────────────────
function ProductsPage({
  onAdd, search, setSearch,
}: {
  onAdd: (p: Product) => void;
  search: string;
  setSearch: (s: string) => void;
}) {
  const [activeCat, setActiveCat] = useState("all");

  const catDefs = useMemo(() => [
    { id: "all",        label: "All",        emoji: "🏆" },
    { id: "jerseys",    label: "Jerseys",    emoji: "👕" },
    { id: "balls",      label: "Balls",      emoji: "⚽" },
    { id: "shoes",      label: "Shoes",      emoji: "👟" },
    { id: "gym",        label: "Gym",        emoji: "🏋️" },
    { id: "bicycles",   label: "Bicycles",   emoji: "🚲" },
    { id: "trophies",   label: "Trophies",   emoji: "🏆" },
    { id: "sportswear", label: "Sportswear", emoji: "🧢" },
  ].map(c => ({
    ...c,
    count: c.id === "all" ? PRODUCTS.length : PRODUCTS.filter(p => p.category === c.id).length,
  })), []);

  const filtered = useMemo(() => {
    let list = activeCat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCat);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q));
    }
    return list;
  }, [activeCat, search]);

  return (
    <main className="pt-16">
      {/* Header banner */}
      <div className="bg-gradient-to-br from-blue-800 to-blue-950 py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-blue-300 font-bold text-xs uppercase tracking-widest mb-2">Catalog</p>
          <h1 className="text-4xl font-black text-white uppercase mb-2" style={{ fontFamily: "var(--font-display)" }}>All Products</h1>
          <p className="text-blue-300 text-sm">Browse {PRODUCTS.length}+ premium sports products across 7 categories</p>
        </div>
      </div>

      {/* Sticky filter bar */}
      <div className="sticky top-16 z-20 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 space-y-3">
          <div className="flex items-center bg-gray-100 rounded-xl px-4 py-2.5 gap-3">
            <Search size={16} className="text-gray-400 flex-shrink-0" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products by name..."
              className="bg-transparent text-sm w-full outline-none text-gray-700 placeholder-gray-400"
            />
            {search && (
              <button onClick={() => setSearch("")}>
                <X size={14} className="text-gray-400 hover:text-gray-600" />
              </button>
            )}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-0.5" style={{ scrollbarWidth: "none" }}>
            {catDefs.map(c => (
              <button
                key={c.id}
                onClick={() => setActiveCat(c.id)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 uppercase tracking-wide ${
                  activeCat === c.id
                    ? "bg-blue-700 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {c.emoji} {c.label}
                <span className={`text-[10px] ${activeCat === c.id ? "text-blue-200" : "text-gray-400"}`}>({c.count})</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <p className="text-sm text-gray-400 mb-6 font-medium">
          {filtered.length} product{filtered.length !== 1 ? "s" : ""}
          {search ? ` matching "${search}"` : ""}
          {activeCat !== "all" ? ` · ${catDefs.find(c => c.id === activeCat)?.label}` : ""}
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search size={28} className="text-gray-300" />
            </div>
            <p className="text-gray-500 text-lg font-bold">No products found</p>
            <p className="text-gray-400 text-sm mt-1 mb-5">Try adjusting your search or filter</p>
            <button
              onClick={() => { setSearch(""); setActiveCat("all"); }}
              className="px-6 py-2.5 bg-blue-700 text-white rounded-xl font-bold text-sm hover:bg-blue-800 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filtered.map(p => <ProductCard key={p.id} p={p} onAdd={onAdd} />)}
          </div>
        )}
      </div>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ABOUT PAGE
// ─────────────────────────────────────────────────────────────────────────────
function AboutPage() {
  return (
    <main className="pt-16">
      {/* Hero */}
      <div className="relative bg-blue-800 py-20 px-6 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1400&h=600&fit=crop&auto=format"
          alt="Sports"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative max-w-7xl mx-auto">
          <p className="text-blue-300 font-bold text-xs uppercase tracking-widest mb-3">Our Story</p>
          <h1 className="text-5xl font-black text-white uppercase mb-4" style={{ fontFamily: "var(--font-display)" }}>
            About Magasin Sport Class
          </h1>
          <p className="text-blue-200 text-lg max-w-2xl">
            Empowering athletes and sports enthusiasts across Rwanda with premium gear and equipment.
          </p>
        </div>
      </div>

      {/* Story section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-blue-700 font-bold text-xs uppercase tracking-widest mb-3">Who We Are</p>
              <h2 className="text-3xl font-black text-gray-900 uppercase mb-6" style={{ fontFamily: "var(--font-display)" }}>
                Rwanda&apos;s Premier Sports Retail Store
              </h2>
              <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
                <p>
                  Magasin Sport Class was founded with a clear mission: to make premium quality sports products accessible to every athlete and sports lover in Rwanda. We believe that having the right gear is the first step toward achieving your sporting goals.
                </p>
                <p>
                  From the local football club player seeking an authentic Premier League jersey, to the fitness enthusiast building their home gym, we cater to every sports need. Our catalog spans over 115 products across 7 major categories.
                </p>
                <p>
                  We operate primarily through WhatsApp for a personal, responsive shopping experience — fast responses, honest advice, and zero hassle. No queues, no complicated checkout flows.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&h=500&fit=crop&auto=format"
                alt="Sports equipment"
                className="w-full rounded-2xl object-cover h-80 lg:h-96"
              />
              <div className="absolute -bottom-5 -left-5 bg-blue-700 rounded-2xl p-6 shadow-xl">
                <p className="text-4xl font-black text-white" style={{ fontFamily: "var(--font-display)" }}>500+</p>
                <p className="text-blue-300 text-sm font-semibold mt-0.5">Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-700 rounded-2xl p-8 text-white">
              <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center mb-5 text-blue-900">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-black uppercase mb-3" style={{ fontFamily: "var(--font-display)" }}>Our Mission</h3>
              <p className="text-blue-200 text-sm leading-relaxed">
                To provide every Rwandan athlete — professional or amateur — access to high-quality, authentic sports gear at fair prices. We aim to be the most trusted sports retail brand in Rwanda, making buying sports equipment simple, personal, and enjoyable through our WhatsApp-first approach.
              </p>
            </div>
            <div className="bg-gray-900 rounded-2xl p-8 text-white">
              <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center mb-5 text-blue-900">
                <Globe size={24} />
              </div>
              <h3 className="text-xl font-black uppercase mb-3" style={{ fontFamily: "var(--font-display)" }}>Our Vision</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                To become the leading sports equipment retailer across East Africa, known for exceptional product quality and personal customer service. We envision a Rwanda — and region — where quality sports gear is accessible to every athlete, from grassroots level to professional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-blue-700 font-bold text-xs uppercase tracking-widest mb-2">What We Stand For</p>
            <h2 className="text-3xl font-black text-gray-900 uppercase" style={{ fontFamily: "var(--font-display)" }}>Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Award size={22} />, title: "Quality First",  text: "We never compromise. Every item is authentic and carefully selected before reaching your hands." },
              { icon: <Users size={22} />, title: "Community",      text: "We support local sports clubs, schools, and individual athletes across Rwanda." },
              { icon: <Shield size={22} />, title: "Trust",         text: "Built on transparency. Fair pricing, honest advice, and no hidden fees ever." },
              { icon: <Zap size={22} />,   title: "Fast Service",   text: "Quick WhatsApp responses, speedy delivery, and an obsession with getting things right." },
            ].map(v => (
              <div key={v.title} className="text-center p-6 rounded-2xl hover:bg-blue-50 transition-colors">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-blue-700">
                  {v.icon}
                </div>
                <h4 className="font-black text-gray-900 uppercase mb-2 text-sm" style={{ fontFamily: "var(--font-display)" }}>{v.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CONTACT PAGE
// ─────────────────────────────────────────────────────────────────────────────
function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hello Magasin Sport Class!\n\nName: ${form.name}\nPhone: ${form.phone || "—"}\n\nMessage:\n${form.message}`
    );
    window.open(`https://wa.me/250788560045?text=${msg}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <main className="pt-16">
      {/* Header */}
      <div className="bg-blue-800 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-blue-300 font-bold text-xs uppercase tracking-widest mb-2">Get In Touch</p>
          <h1 className="text-4xl font-black text-white uppercase mb-2" style={{ fontFamily: "var(--font-display)" }}>Contact Us</h1>
          <p className="text-blue-200 text-sm">We respond quickly on WhatsApp. Reach out anytime!</p>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
            {/* Contact channels */}
            <div>
              <h2 className="text-2xl font-black text-gray-900 uppercase mb-8" style={{ fontFamily: "var(--font-display)" }}>
                Reach Us Directly
              </h2>

              <a
                href="https://wa.me/250788560045"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-5 p-6 bg-green-50 hover:bg-green-100 border-2 border-green-200 rounded-2xl mb-4 transition-colors group"
              >
                <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <MessageCircle size={26} className="text-white" />
                </div>
                <div>
                  <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">WhatsApp — Fastest Response</p>
                  <p className="text-xl font-black text-gray-900">+250 788 560 045</p>
                  <p className="text-xs text-gray-500 mt-0.5">Tap to open a WhatsApp chat instantly</p>
                </div>
              </a>

              <a
                href="https://www.instagram.com/magasinsportclass/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 bg-pink-50 hover:bg-pink-100 border border-pink-100 rounded-2xl mb-3 transition-colors"
              >
                <div className="w-11 h-11 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Instagram size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-xs font-bold text-pink-600 uppercase tracking-widest mb-0.5">Instagram</p>
                  <p className="font-bold text-gray-800 text-sm">@magasinsportclass</p>
                </div>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=100023688762460&locale=en_GB"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 bg-blue-50 hover:bg-blue-100 border border-blue-100 rounded-2xl mb-6 transition-colors"
              >
                <div className="w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Facebook size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-0.5">Facebook</p>
                  <p className="font-bold text-gray-800 text-sm">Magasin Sport Class</p>
                </div>
              </a>

              <div className="bg-gray-50 rounded-2xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-blue-700 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">Location</p>
                    <p className="text-gray-500 text-sm">Kigali, Rwanda</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone size={16} className="text-blue-700 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">Business Hours</p>
                    <p className="text-gray-500 text-sm">Monday – Saturday: 8:00am – 8:00pm<br />Sunday: 10:00am – 6:00pm</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div>
              <h2 className="text-2xl font-black text-gray-900 uppercase mb-8" style={{ fontFamily: "var(--font-display)" }}>
                Send a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Your Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="Jean-Claude Muhire"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone / WhatsApp</label>
                  <input
                    value={form.phone}
                    onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    placeholder="+250 7XX XXX XXX"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message or Order Details *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    placeholder="I'd like to order... / I have a question about..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className={`w-full py-4 font-black rounded-2xl transition-all duration-200 flex items-center justify-center gap-2.5 text-sm uppercase tracking-wide ${
                    sent
                      ? "bg-green-500 text-white"
                      : "bg-green-500 hover:bg-green-600 text-white active:scale-95"
                  }`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {sent ? <><CheckCircle size={18} /> Message Sent!</> : <><MessageCircle size={18} /> Send via WhatsApp</>}
                </button>
                <p className="text-xs text-gray-400 text-center">
                  This will open WhatsApp with your message pre-filled for a faster response.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// APP ROOT
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");

  const addToCart = useCallback((p: Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === p.id);
      if (existing) return prev.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...p, qty: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((id: number) => {
    setCart(prev => prev.filter(i => i.id !== id));
  }, []);

  const updateQty = useCallback((id: number, delta: number) => {
    setCart(prev =>
      prev.map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i)
          .filter(i => i.qty > 0)
    );
  }, []);

  const navigateTo = useCallback((p: Page) => {
    setPage(p);
    if (p !== "products") setSearch("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar
        page={page}
        setPage={navigateTo}
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        search={search}
        setSearch={setSearch}
      />

      {cartOpen && (
        <CartSidebar
          cart={cart}
          onClose={() => setCartOpen(false)}
          onRemove={removeFromCart}
          onQty={updateQty}
        />
      )}

      {page === "home"     && <HomePage onAdd={addToCart} setPage={navigateTo} />}
      {page === "products" && <ProductsPage onAdd={addToCart} search={search} setSearch={setSearch} />}
      {page === "about"    && <AboutPage />}
      {page === "contact"  && <ContactPage />}

      <Footer setPage={navigateTo} />
      <FloatingWA />
    </div>
  );
}
