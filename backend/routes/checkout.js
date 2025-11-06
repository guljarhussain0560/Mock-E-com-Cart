const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { validateCheckout, asyncHandler } = require('../middleware/validation');

// MOCK USER ID - hardcoded for demo purposes
const MOCK_USER_ID = 1;

// POST /api/checkout -> { cartItems, name, email }
router.post('/', validateCheckout, asyncHandler(async (req, res) => {
  const { name, email } = req.body;

  // Fetch cart items for this user only
  const items = await Cart.findAll({ 
    where: { user_id: MOCK_USER_ID },
    include: [{ model: Product, as: 'product' }] 
  });
  
  if (!items || items.length === 0) {
    return res.status(400).json({ 
      success: false,
      message: 'Cart is empty. Please add items before checking out.' 
    });
  }
  
  const receiptItems = items.map((it) => ({
    product: { id: it.product.id, name: it.product.name, price: it.product.price },
    qty: it.qty,
    subtotal: it.product.price * it.qty,
  }));
  
  const total = receiptItems.reduce((s, r) => s + r.subtotal, 0);

  // Clear cart for this user only
  await Cart.destroy({ where: { user_id: MOCK_USER_ID } });

  const receipt = {
    customer: { name: name || 'Guest', email: email || null },
    items: receiptItems,
    total,
    timestamp: new Date().toISOString(),
  };

  res.json(receipt);
}));

module.exports = router;
