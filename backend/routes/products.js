const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { asyncHandler } = require('../middleware/validation');

// GET /api/products
router.get('/', asyncHandler(async (req, res) => {
  const products = await Product.findAll();
  res.json(products);
}));

// POST /api/products - Add new product
router.post('/', asyncHandler(async (req, res) => {
  const { name, price, image_url } = req.body;

  // Validation
  if (!name || !name.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Product name is required'
    });
  }

  const productPrice = parseFloat(price);
  if (!productPrice || productPrice <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Price must be a positive number'
    });
  }

  if (!image_url || !image_url.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Image URL is required'
    });
  }

  // Create product
  const product = await Product.create({
    name: name.trim(),
    price: productPrice,
    image_url: image_url.trim()
  });

  res.status(201).json({
    success: true,
    message: 'Product added successfully',
    data: product
  });
}));

module.exports = router;
