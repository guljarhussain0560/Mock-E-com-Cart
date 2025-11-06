// Validation middleware
const validateProduct = (req, res, next) => {
  const { productId, qty } = req.body;
  
  if (!productId || typeof productId !== 'number') {
    return res.status(400).json({ 
      success: false,
      message: 'Invalid productId. Must be a number.' 
    });
  }
  
  if (qty !== undefined && (typeof qty !== 'number' || qty < 1)) {
    return res.status(400).json({ 
      success: false,
      message: 'Invalid quantity. Must be a positive number.' 
    });
  }
  
  next();
};

const validateCheckout = (req, res, next) => {
  const { name, email } = req.body;
  
  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({ 
      success: false,
      message: 'Name is required and must be a non-empty string.' 
    });
  }
  
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ 
      success: false,
      message: 'Invalid email format.' 
    });
  }
  
  next();
};

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = {
  validateProduct,
  validateCheckout,
  asyncHandler
};
