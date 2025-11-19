'use client'

import { ChevronLeft } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

export default function CartPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      image: '/classic-hotdog-with-toppings.jpg',
      name: 'Classic Hotdog',
      price: '35.000đ',
      quantity: 1,
    },
  ])

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity > 0) {
      setCartItems(
        cartItems.map((item) =>
          item.id === id ? { ...item, quantity: newQuantity } : item
        )
      )
    }
  }

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center justify-between border-b border-gray-100">
        <button
          onClick={() => onNavigate('product')}
          className="p-2 hover:bg-gray-100 rounded-lg transition flex items-center justify-center w-10 h-10 bg-gray-100"
        >
          <ChevronLeft size={20} className="text-gray-800" />
        </button>
        <h1 className="text-lg font-bold text-gray-800">Cart</h1>
        <button
          className="text-orange-500 font-bold text-sm hover:opacity-80 transition"
          onClick={() => alert('Edit items')}
        >
          EDIT ITEMS
        </button>
      </div>

      {/* Cart Items Section */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {cartItems.map((item) => (
          <div key={item.id} className="flex gap-4">
            {/* Product Image */}
            <div className="w-24 h-24 bg-gray-200 rounded-xl overflow-hidden flex-shrink-0 relative">
              <Image
                src={item.image || '/placeholder.svg'}
                alt={item.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Product Info */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-gray-800 text-base">{item.name}</h3>
                <p className="text-gray-800 font-bold text-lg mt-1">{item.price}</p>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-bold hover:bg-gray-400 transition"
                >
                  −
                </button>
                <span className="w-4 text-center font-semibold text-gray-800">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-bold hover:bg-gray-400 transition"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Section - Delivery Address and Total */}
      <div className="border-t border-gray-100 bg-gray-50 px-4 py-6 space-y-6">
        {/* Delivery Address */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-gray-600 font-bold text-sm">DELIVERY ADDRESS</p>
            <button className="text-orange-500 font-bold text-sm hover:opacity-80 transition">
              EDIT
            </button>
          </div>
          <div className="bg-blue-50 rounded-lg px-4 py-3">
            <p className="text-gray-700 text-sm">05 Phan Tứ, Mỹ An, Ngũ Hành Sơn</p>
          </div>
        </div>

        {/* Total and Payment */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 font-bold text-sm">TOTAL:</p>
            <p className="text-gray-800 font-bold text-2xl">35.000đ</p>
          </div>
          <button 
            onClick={() => onNavigate('payment')}
            className="flex items-center gap-1 text-orange-500 font-bold hover:opacity-80 transition"
          >
            Payment
            <span>›</span>
          </button>
        </div>

        {/* Place Order Button */}
        <button className="w-full bg-orange-500 text-white font-bold py-4 rounded-xl hover:bg-orange-600 transition text-lg">
          PLACE ORDER
        </button>
      </div>
    </div>
  )
}
