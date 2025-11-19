'use client'

import { ChevronLeft } from 'lucide-react'
import { useState } from 'react'

export default function PaymentCashConfirmationPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [quantity, setQuantity] = useState(1)

  const handleQuantityChange = (change: number) => {
    setQuantity(prev => Math.max(1, prev + change))
  }

  return (
    <div className="w-full h-screen bg-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-3 border-b border-gray-100 flex-shrink-0">
        <button
          onClick={() => onNavigate('payment')}
          className="p-2 hover:bg-gray-100 rounded-lg transition flex items-center justify-center w-10 h-10 bg-gray-100"
        >
          <ChevronLeft size={20} className="text-gray-800" />
        </button>
        <h1 className="text-lg font-bold text-gray-800">Cart</h1>
        <div className="ml-auto">
          <p className="text-orange-500 font-bold text-sm cursor-pointer hover:opacity-80">EDIT ITEMS</p>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        {/* Product Item */}
        <div className="flex gap-4 pb-6">
          <img
            src="/classic-hotdog-with-toppings.jpg"
            alt="Classic Hotdog"
            className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
          />
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-gray-800 mb-1">Classic Hotdog</h3>
              <p className="text-orange-500 font-bold text-lg">35.000đ</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleQuantityChange(-1)}
                className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 font-bold hover:bg-gray-300 transition flex items-center justify-center"
              >
                −
              </button>
              <span className="text-gray-800 font-bold w-6 text-center">{quantity}</span>
              <button
                onClick={() => handleQuantityChange(1)}
                className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 font-bold hover:bg-gray-300 transition flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Fixed */}
      <div className="border-t border-gray-100 bg-orange-50 px-4 py-6 space-y-4 flex-shrink-0">
        {/* Delivery Address */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-gray-600 font-bold text-xs uppercase">Delivery Address</p>
            <p className="text-orange-500 font-bold text-xs cursor-pointer hover:opacity-80">EDIT</p>
          </div>
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-gray-700 text-sm">05 Phan Tư, Mỹ An, Ngũ Hành Sơn</p>
          </div>
        </div>

        {/* Total and Payment Method */}
        <div className="space-y-3 pt-3 border-t border-orange-100">
          <div className="flex items-center justify-between">
            <p className="text-gray-600 font-bold text-sm">TOTAL:</p>
            <p className="text-gray-800 font-bold text-2xl">35.000đ</p>
          </div>
          <div className="flex items-center justify-between">
            <span></span>
            <button
              onClick={() => onNavigate('payment')}
              className="text-orange-500 font-bold text-sm hover:opacity-80 transition cursor-pointer"
            >
              Cash ›
            </button>
          </div>
        </div>

        {/* Place Order Button */}
        <button onClick={() => onNavigate('order-success')} className="w-full bg-orange-500 text-white font-bold py-4 rounded-lg hover:bg-orange-600 transition text-lg mt-4">
          PLACE ORDER
        </button>
      </div>
    </div>
  )
}
