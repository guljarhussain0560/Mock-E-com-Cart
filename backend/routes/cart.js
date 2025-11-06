const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { validateProduct, asyncHandler } = require('../middleware/validation');

// MOCK USER ID - hardcoded for demo purposes
const MOCK_USER_ID = 1;

// POST /api/cart -> { productId, qty }
router.post('/', validateProduct, asyncHandler(async (req, res) => {
  const { productId, qty = 1 } = req.body;

  // Check if product exists
  const product = await Product.findByPk(productId);
  if (!product) {
    return res.status(404).json({ 
      success: false,
      message: 'Product not found' 
    });
  }

  // Check if same product already in cart for this user
  let item = await Cart.findOne({ 
    where: { 
      product_id: productId,
      user_id: MOCK_USER_ID 
    } 
  });
  
  if (item) {
    // Update quantity if item exists
    item.qty = item.qty + qty;
    await item.save();
  } else {
    // Create new cart item with user_id
    item = await Cart.create({ 
      product_id: productId, 
      qty,
      user_id: MOCK_USER_ID 
    });
  }

  // Fetch updated cart for this user
  const cart = await Cart.findAll({ 
    where: { user_id: MOCK_USER_ID },
    include: [{ model: Product, as: 'product' }] 
  });
  
  res.json({ 
    success: true,
    data: cart,
    message: 'Item added to cart successfully' 
  });
}));

// GET /api/cart -> { items, total }
router.get('/', asyncHandler(async (req, res) => {
  // Fetch cart items for this user only
  const items = await Cart.findAll({ 
    where: { user_id: MOCK_USER_ID },
    include: [{ model: Product, as: 'product' }] 
  });
  
  const result = items.map((it) => ({
    id: it.id,
    product: it.product,
    qty: it.qty,
    subtotal: (it.product.price * it.qty),
  }));
  
  const total = result.reduce((s, r) => s + r.subtotal, 0);
  
  res.json({ 
    success: true,
    items: result, 
    total 
  });
}));

// DELETE /api/cart/:id
router.delete('/:id', asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id);
  
  if (isNaN(id)) {
    return res.status(400).json({ 
      success: false,
      message: 'Invalid cart item ID' 
    });
  }

  // Delete only if item belongs to this user
  const deletedCount = await Cart.destroy({ 
    where: { 
      id,
      user_id: MOCK_USER_ID 
    } 
  });
  
  if (deletedCount === 0) {
    return res.status(404).json({ 
      success: false,
      message: 'Cart item not found or does not belong to user' 
    });
  }

  // Fetch updated cart for this user
  const items = await Cart.findAll({ 
    where: { user_id: MOCK_USER_ID },
    include: [{ model: Product, as: 'product' }] 
  });
  
  const result = items.map((it) => ({
    id: it.id,
    product: it.product,
    qty: it.qty,
    subtotal: (it.product.price * it.qty),
  }));
  
  const total = result.reduce((s, r) => s + r.subtotal, 0);
  
  res.json({ 
    success: true,
    items: result, 
    total,
    message: 'Item removed from cart successfully' 
  });
}));

module.exports = router;
