import asyncHandler from 'express-async-handler';
import Product from '../models/Product.js';
import Shop from '../models/Shop.js';

export const getProducts = asyncHandler(async (req, res) => {
  const keyword = req.query.search
    ? { name: { $regex: req.query.search, $options: 'i' } }
    : {};
  const products = await Product.find(keyword).populate('shop', 'name location isApproved');
  res.json(products.filter((product) => product.shop?.isApproved));
});

export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate('shop', 'name location phone isApproved');
  if (!product || !product.shop?.isApproved) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json(product);
});

export const createProduct = asyncHandler(async (req, res) => {
  const shop = await Shop.findOne({ owner: req.user._id });
  if (!shop) {
    res.status(400);
    throw new Error('Create a shop profile before adding products');
  }

  const product = await Product.create({
    ...req.body,
    shop: shop._id,
    owner: req.user._id
  });

  res.status(201).json(product);
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (product.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not allowed to edit this product');
  }

  Object.assign(product, req.body);
  const updatedProduct = await product.save();
  res.json(updatedProduct);
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (product.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not allowed to delete this product');
  }

  await product.deleteOne();
  res.json({ message: 'Product removed' });
});

export const getOwnerProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ owner: req.user._id }).populate('shop', 'name isApproved');
  res.json(products);
});
