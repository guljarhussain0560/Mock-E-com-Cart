# Backend

## Tech Stack
- Node.js + Express
- Sequelize + SQLite
- CORS

## Structure
```
backend/
├── server.js       # Entry point
├── models/         # Product, Cart
├── routes/         # products, cart, checkout
└── data/           # database.sqlite (auto-created)
```

## Run
```bash
cd backend
npm install
npm run dev
```
**Starts at:** http://localhost:5000

## API Endpoints
```
GET    /api/products      # Get all products
POST   /api/products      # Create product
GET    /api/cart          # Get cart
POST   /api/cart          # Add to cart
DELETE /api/cart/:id      # Remove item
POST   /api/checkout      # Complete order
```

## Database
SQLite at `backend/data/database.sqlite` (auto-created)
