import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function CartView() {
  const [cart, setCart] = useState({ items: [], total: 0 })
  const [loading, setLoading] = useState(true)
  const [removingItem, setRemovingItem] = useState(null)

  const fetchCart = async () => {
    try {
      const res = await axios.get('/api/cart')
      setCart(res.data)
      setLoading(false)
    } catch (err) {
      console.error(err)
      setLoading(false)
    }
  }

  useEffect(() => { fetchCart() }, [])

  const removeItem = async (id) => {
    setRemovingItem(id)
    try {
      await axios.delete(`/api/cart/${id}`)
      await fetchCart()
    } catch (err) {
      console.error(err)
    }
    setRemovingItem(null)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!cart.items.length) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h3>
        <p className="text-gray-600 mb-6">Add some products to get started!</p>
        <a href="/" className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all">
          Browse Products
        </a>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {cart.items.map((it) => (
        <div 
          key={it.id} 
          className={`bg-white rounded-xl shadow-sm border border-gray-100 p-5 transition-all ${
            removingItem === it.id ? 'opacity-50 scale-95' : 'hover:shadow-md'
          }`}
        >
          <div className="flex items-center space-x-4">
            {/* Product Image */}
            <div className="flex-shrink-0">
              <img 
                src={it.product.image_url} 
                alt={it.product.name} 
                className="w-24 h-24 object-cover rounded-lg" 
              />
            </div>

            {/* Product Details */}
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {it.product.name}
              </h3>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  ${it.product.price.toFixed(2)} each
                </span>
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                  Qty: {it.qty}
                </span>
              </div>
            </div>

            {/* Price & Actions */}
            <div className="flex flex-col items-end space-y-2">
              <div className="text-2xl font-bold text-blue-600">
                ${it.subtotal.toFixed(2)}
              </div>
              <button 
                className="flex items-center space-x-1 text-red-600 hover:text-red-700 font-medium transition-colors disabled:opacity-50"
                onClick={() => removeItem(it.id)}
                disabled={removingItem === it.id}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span>Remove</span>
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Cart Total */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-200 p-6">
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold text-gray-700">Cart Total</span>
          <span className="text-3xl font-bold text-blue-600">${cart.total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}
