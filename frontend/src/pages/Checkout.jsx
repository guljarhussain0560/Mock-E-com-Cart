import React, { useState } from 'react'
import CheckoutForm from '../components/CheckoutForm'
import ReceiptModal from '../components/ReceiptModal'

export default function Checkout() {
  const [receipt, setReceipt] = useState(null)

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Checkout
        </h1>
        <p className="text-gray-600">Complete your order information</p>
      </div>

      {/* Checkout Form */}
      <CheckoutForm onSuccess={(r) => setReceipt(r)} />
      
      {/* Receipt Modal */}
      <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />
    </div>
  )
}
