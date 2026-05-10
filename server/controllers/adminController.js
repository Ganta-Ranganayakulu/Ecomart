import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import Shop from '../models/Shop.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';

export const getAdminStats = asyncHandler(async (req, res) => {
  const [users, shops, products, orders] = await Promise.all([
    User.countDocuments(),
    Shop.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments()
  ]);

  res.json({ users, shops, products, orders });
});

export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password').sort('-createdAt');
  res.json(users);
});

export const getAllShops = asyncHandler(async (req, res) => {
  const shops = await Shop.find().populate('owner', 'name email').sort('-createdAt');
  res.json(shops);
});

export const approveShop = asyncHandler(async (req, res) => {
  const shop = await Shop.findById(req.params.id);
  if (!shop) {
    res.status(404);
    throw new Error('Shop not found');
  }

  shop.isApproved = req.body.isApproved;
  const updatedShop = await shop.save();
  res.json(updatedShop);
});

export const toggleUserStatus = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.isActive = !user.isActive;
  await user.save();
  res.json({ message: 'User status updated', isActive: user.isActive });
});
