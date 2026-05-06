const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI;

// ─────────────────────────────────────────────────
// Schemas
// ─────────────────────────────────────────────────
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: { type: String, default: 'user' },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  originalPrice: Number,
  discount: Number,
  images: [String],
  category: String,
  brand: String,
  stock: Number,
  ratings: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  reviews: [],
  isFeatured: { type: Boolean, default: false },
  isPrime: { type: Boolean, default: false },
  seller: String,
  tags: [String]
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
const Product = mongoose.model('Product', productSchema);

// ─────────────────────────────────────────────────
// Users
// ─────────────────────────────────────────────────
const users = [
  {
    name: 'Admin User',
    email: 'admin@amazon.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    name: 'Test User',
    email: 'user@amazon.com',
    password: 'user123',
    role: 'user'
  }
];

// ─────────────────────────────────────────────────
// Products (FIXED IMAGES)
// ─────────────────────────────────────────────────
const products = [
  {
    title: 'iPhone 15',
    description: 'Latest Apple smartphone with A16 chip',
    price: 69999,
    originalPrice: 79900,
    discount: 12,
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484c1f3b',
      'https://images.unsplash.com/photo-1510557880182-3c6a6b6d8b1f'
    ],
    category: 'Electronics',
    brand: 'Apple',
    stock: 50,
    ratings: 4.5,
    numReviews: 2000,
    isFeatured: true,
    isPrime: true,
    seller: 'Apple India'
  },
  {
    title: 'Samsung Galaxy S24',
    description: 'Flagship Android phone',
    price: 124999,
    originalPrice: 134999,
    discount: 7,
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf'
    ],
    category: 'Electronics',
    brand: 'Samsung',
    stock: 40,
    ratings: 4.4,
    numReviews: 1500,
    isPrime: true,
    seller: 'Samsung India'
  },
  {
    title: 'Sony Headphones',
    description: 'Noise cancelling headphones',
    price: 24990,
    originalPrice: 34990,
    discount: 28,
    images: [
      'https://images.unsplash.com/photo-1585386959984-a4155224a1ad'
    ],
    category: 'Electronics',
    brand: 'Sony',
    stock: 80,
    ratings: 4.6,
    numReviews: 5000,
    isFeatured: true,
    isPrime: true,
    seller: 'Sony'
  },
  {
    title: 'MacBook Air M2',
    description: 'Apple laptop with M2 chip',
    price: 99900,
    originalPrice: 114900,
    discount: 13,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8'
    ],
    category: 'Electronics',
    brand: 'Apple',
    stock: 25,
    ratings: 4.7,
    numReviews: 3000,
    isFeatured: true,
    isPrime: true,
    seller: 'Apple'
  },
  {
    title: 'Running Shoes',
    description: 'Comfortable sports shoes',
    price: 1999,
    originalPrice: 3999,
    discount: 50,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff'
    ],
    category: 'Clothing',
    brand: 'Nike',
    stock: 100,
    ratings: 4.3,
    numReviews: 2000,
    isPrime: true,
    seller: 'Nike'
  },
  {
    title: 'Books Bundle',
    description: 'Popular self help books',
    price: 499,
    originalPrice: 999,
    discount: 50,
    images: [
      'https://images.unsplash.com/photo-1512820790803-83ca734da794'
    ],
    category: 'Books',
    brand: 'Penguin',
    stock: 300,
    ratings: 4.6,
    numReviews: 10000,
    isFeatured: true,
    isPrime: true,
    seller: 'Books Store'
  },
  {
    title: 'Coffee Mug',
    description: 'Stylish ceramic mug',
    price: 299,
    originalPrice: 599,
    discount: 50,
    images: [
      'https://images.unsplash.com/photo-1511920170033-f8396924c348'
    ],
    category: 'Home',
    brand: 'Generic',
    stock: 500,
    ratings: 4.2,
    numReviews: 3000,
    isPrime: true,
    seller: 'Home Store'
  },
  {
    title: 'Backpack',
    description: 'Laptop backpack waterproof',
    price: 1299,
    originalPrice: 2499,
    discount: 48,
    images: [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee'
    ],
    category: 'Accessories',
    brand: 'Wildcraft',
    stock: 200,
    ratings: 4.3,
    numReviews: 4000,
    isPrime: true,
    seller: 'Wildcraft'
  }
];

// ─────────────────────────────────────────────────
// Seeder
// ─────────────────────────────────────────────────
async function seed() {
  try {
    console.log('Connecting DB...');
    await mongoose.connect(MONGO_URI);

    await User.deleteMany();
    await Product.deleteMany();

    const hashedUsers = await Promise.all(
      users.map(async (u) => ({
        ...u,
        password: await bcrypt.hash(u.password, 10)
      }))
    );

    await User.insertMany(hashedUsers);
    await Product.insertMany(products);

    console.log('✅ Data Seeded Successfully');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();