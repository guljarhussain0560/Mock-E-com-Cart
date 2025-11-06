import React, { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import CartPage from './pages/Cart'
import Checkout from './pages/Checkout'
import AddProduct from './pages/AddProduct'
import axios from 'axios'

export default function App() {
  const [cartCount, setCartCount] = useState(0)
  const location = useLocation()

  useEffect(() => {
    fetchCartCount()
  }, [location])

  const fetchCartCount = async () => {
    try {
      const res = await axios.get('/api/cart')
      const count = res.data.items.reduce((sum, item) => sum + item.qty, 0)
      setCartCount(count)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      {/* Navigation Header */}
      <Navbar cartCount={cartCount} />

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}
