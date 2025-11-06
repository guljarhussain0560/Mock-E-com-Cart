import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function ProductGrid() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [addingToCart, setAddingToCart] = useState(null)

  useEffect(() => {
    axios.get('/api/products').then((res) => {
      setProducts(res.data)
      setLoading(false)
    })
  }, [])

  const addToCart = async (id) => {
    setAddingToCart(id)
    try {
      await axios.post('/api/cart', { productId: id, qty: 1 })
      // Show success feedback
      setTimeout(() => setAddingToCart(null), 500)
    } catch (err) {
      console.error(err)
      setAddingToCart(null)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="max-w-md mx-auto">
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">No Products Yet</h3>
          <p className="text-gray-600 mb-6">
            Get started by adding your first product to the store!
          </p>
          <a 
            href="/add-product" 
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold px-6 py-3 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Your First Product
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((p) => (
        <div 
          key={p.id} 
          className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
        >
          {/* Product Image */}
          <div className="relative overflow-hidden bg-gray-100">
            <img 
              src={p.image_url} 
              alt={p.name} 
              className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" 
            />
            <div className="absolute top-3 right-3">
              <span className="bg-white px-3 py-1 rounded-full text-sm font-semibold text-gray-700 shadow-md">
                ${p.price.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Product Info */}
          <div className="p-5">
            <h3 className="font-semibold text-lg text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
              {p.name}
            </h3>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-blue-600">
                ${p.price.toFixed(2)}
              </div>
              <button 
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  addingToCart === p.id
                    ? 'bg-green-500 text-white'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg'
                }`}
                onClick={() => addToCart(p.id)}
                disabled={addingToCart === p.id}
              >
                {addingToCart === p.id ? (
                  <span className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Added!</span>
                  </span>
                ) : (
                  <span className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span>Add to Cart</span>
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
