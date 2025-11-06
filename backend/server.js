const express = require('express');
const cors = require('cors');
const path = require('path');
const axios = require('axios');
const sequelize = require('./db/database');
const Product = require('./models/Product');
const Cart = require('./models/Cart');
const User = require('./models/User');

const productsRouter = require('./routes/products');
const cartRouter = require('./routes/cart');
const checkoutRouter = require('./routes/checkout');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/products', productsRouter);
app.use('/api/cart', cartRouter);
app.use('/api/checkout', checkoutRouter);

// Enhanced error handling
app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

async function createMockUser() {
  try {
    const userCount = await User.count();
    if (userCount === 0) {
      await User.create({
        id: 1,
        name: 'Demo User',
        email: 'demo@example.com',
      });
      console.log(' Mock user created (ID: 1, Email: demo@example.com)');
    } else {
      console.log(` Users table initialized with ${userCount} user(s)`);
    }
  } catch (error) {
    console.error(' Failed to create mock user:', error.message);
  }
}

async function seedProducts() {
  try {
    const count = await Product.count();
    
    if (count > 0) {
      console.log(` Database has ${count} products already`);
      return;
    }

    console.log(' Fetching products from Fake Store API...');
    
    // Fetch from Fake Store API
    const response = await axios.get('https://fakestoreapi.com/products?limit=50', {
      timeout: 5000, // 5 second timeout
    });

    if (!response.data || response.data.length === 0) {
      throw new Error('No products returned from API');
    }

    // Map API response to Product model
    for (const item of response.data) {
      await Product.create({
        name: item.title,
        price: parseFloat(item.price),
        image_url: item.image,
      });
    }

    console.log(`✅ Successfully seeded ${response.data.length} products from Fake Store API`);
    
  } catch (error) {
    console.error(' Failed to fetch from Fake Store API:', error.message);
    console.log(' Fallback: You can add products manually via the "Add Product" page');
    console.log(' Or check your internet connection and restart the server');
  }
}

async function start() {
  try {
    // Ensure data directory exists
    const fs = require('fs');
    const dataDir = path.join(__dirname, 'data');
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

    // Sync database (creates tables)
    await sequelize.sync();
    console.log('✅ Database synchronized');
    await createMockUser();

    // Seed products from Fake Store API
    await seedProducts();

    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error(' Failed to start server:', err);
    process.exit(1);
  }
}

start();
