import asyncHandler from 'express-async-handler';
import Shop from '../models/Shop.js';

export const getShops = asyncHandler(async (req, res) => {
  const shops = await Shop.find({ isApproved: true }).populate('owner', 'name email');
  res.json(shops);
});

export const getMyShop = asyncHandler(async (req, res) => {
  const shop = await Shop.findOne({ owner: req.user._id });
  res.json(shop);
});

export const createOrUpdateShop = asyncHandler(async (req, res) => {
  let shop = await Shop.findOne({ owner: req.user._id });

  if (shop) {
    Object.assign(shop, req.body, { isApproved: false });
    shop = await shop.save();
    res.json(shop);
    return;
  }

  shop = await Shop.create({ ...req.body, owner: req.user._id });
  res.status(201).json(shop);
});
