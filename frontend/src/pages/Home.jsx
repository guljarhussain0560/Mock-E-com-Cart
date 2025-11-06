import React from 'react'
import ProductGrid from '../components/ProductGrid'

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Discover Our Products
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Browse through our curated collection of premium items. Quality products at great prices.
        </p>
      </div>

      {/* Products Grid */}
      <ProductGrid />
    </div>
  )
}
