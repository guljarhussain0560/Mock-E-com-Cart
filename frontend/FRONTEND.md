# Frontend

## Tech Stack
- React 18.2 + Vite
- React Router DOM
- Axios + Tailwind CSS

## Structure
```
frontend/src/
├── pages/          # Home, Cart, Checkout, AddProduct
└── components/     # ProductGrid, CartView, CheckoutForm
```

## Run
```bash
cd frontend
npm install
npm run dev
```
**Opens at:** http://localhost:5173

## API
All `/api/*` requests proxy to backend `:5000`
