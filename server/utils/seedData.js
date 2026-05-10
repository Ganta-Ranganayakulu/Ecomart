import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Shop from '../models/Shop.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';

dotenv.config();
await connectDB();

const seed = async () => {
  await Order.deleteMany();
  await Product.deleteMany();
  await Shop.deleteMany();
  await User.deleteMany();

  const admin = await User.create({
    name: 'ECOMART Admin',
    email: 'admin@ecomart.com',
    password: 'admin123',
    role: 'admin'
  });

  const owner = await User.create({
    name: 'Local Shop Owner',
    email: 'owner@ecomart.com',
    password: 'owner123',
    role: 'owner',
    phone: '9876543210'
  });

  await User.create({
    name: 'Demo Customer',
    email: 'customer@ecomart.com',
    password: 'customer123',
    role: 'customer',
    address: 'Main Road, Vijayawada'
  });

  const shop = await Shop.create({
    owner: owner._id,
    name: 'Fresh Basket Mart',
    description: 'Daily grocery, fruits, and household essentials from your neighborhood store.',
    category: 'Grocery',
    location: 'Vijayawada Central',
    phone: '9876543210',
    isApproved: true
  });

  await Product.insertMany([
    {
      shop: shop._id,
      owner: owner._id,
      name: 'Organic Tomatoes',
      description: 'Fresh red tomatoes sourced from nearby farms.',
      category: 'Vegetables',
      price: 45,
      countInStock: 80,
      image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=900&q=80',
      isFeatured: true
    },
    {
      shop: shop._id,
      owner: owner._id,
      name: 'Premium Basmati Rice',
      description: 'Long grain rice for everyday meals and special recipes.',
      category: 'Staples',
      price: 650,
      countInStock: 35,
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80',
      isFeatured: true
    },
    {
      shop: shop._id,
      owner: owner._id,
      name: 'Cold Pressed Groundnut Oil',
      description: 'Pure oil suitable for cooking and traditional recipes.',
      category: 'Cooking',
      price: 210,
      countInStock: 24,
      image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=80'
    }
  ]);

  console.log(`Seed completed. Admin user: ${admin.email}`);
  await mongoose.connection.close();
};

seed().catch(async (error) => {
  console.error(error);
  await mongoose.connection.close();
  process.exit(1);
});
