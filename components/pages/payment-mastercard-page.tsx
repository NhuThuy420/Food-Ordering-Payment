'use client'

import { ChevronLeft, Check } from 'lucide-react'
import { useState } from 'react'

export default function PaymentMastercardPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [selectedPayment] = useState('mastercard')

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-3 border-b border-gray-100">
        <button
          onClick={() => onNavigate('payment')}
          className="p-2 hover:bg-gray-100 rounded-lg transition flex items-center justify-center w-10 h-10 bg-gray-100"
        >
          <ChevronLeft size={20} className="text-gray-800" />
        </button>
        <h1 className="text-lg font-bold text-gray-800">Payment</h1>
      </div>

      {/* Payment Methods */}
      <div className="px-4 py-6">
        <div className="flex gap-4 justify-start">
          {/* Cash Option */}
          <div
            onClick={() => onNavigate('payment')}
            className="flex flex-col items-center gap-2 cursor-pointer transition opacity-60 hover:opacity-80"
          >
            <div className="w-24 h-24 rounded-2xl flex items-center justify-center border-2 border-gray-200 bg-gray-50">
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M24 10C16.3 10 10 13 10 18V30C10 35 16.3 38 24 38C31.7 38 38 35 38 30V18C38 13 31.7 10 24 10Z"
                  stroke="#666"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M24 22C26.2 22 28 20.2 28 18C28 15.8 26.2 14 24 14C21.8 14 20 15.8 20 18C20 20.2 21.8 22 24 22Z"
                  stroke="#666"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </div>
            <p className="text-gray-800 font-semibold text-sm">Cash</p>
          </div>

          {/* Visa Option */}
          <div
            onClick={() => onNavigate('payment')}
            className="flex flex-col items-center gap-2 cursor-pointer transition opacity-60 hover:opacity-80"
          >
            <div className="w-24 h-24 rounded-2xl flex items-center justify-center border-2 border-gray-200 bg-gray-50">
              <svg
                width="50"
                height="32"
                viewBox="0 0 50 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <text
                  x="50%"
                  y="50%"
                  dominantBaseline="middle"
                  textAnchor="middle"
                  fontSize="18"
                  fontWeight="bold"
                  fill="#1434CB"
                >
                  VISA
                </text>
              </svg>
            </div>
            <p className="text-gray-800 font-semibold text-sm">Visa</p>
          </div>

          {/* Mastercard Option - Selected */}
          <div className="flex flex-col items-center gap-2">
            <div className="w-24 h-24 rounded-2xl flex items-center justify-center border-2 border-orange-500 bg-white relative">
              <div className="flex gap-1 items-center">
                <div className="w-5 h-5 rounded-full bg-red-500"></div>
                <div className="w-5 h-5 rounded-full bg-orange-400"></div>
              </div>
              {/* Checkmark */}
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                <Check size={16} className="text-white" strokeWidth={3} />
              </div>
            </div>
            <p className="text-gray-800 font-semibold text-sm">Mastercard</p>
          </div>
        </div>
      </div>

      {/* Card Illustration */}
      <div className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="w-48 h-32 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl relative overflow-hidden shadow-lg mb-6">
          {/* Card Elements */}
          <div className="absolute top-4 left-4 w-8 h-5 bg-white rounded-full opacity-70"></div>
          <div className="absolute top-12 left-4 right-4 h-4 bg-white rounded opacity-50"></div>
          <div className="absolute bottom-4 left-4 right-4 h-3 bg-white rounded opacity-50"></div>
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500 transform rotate-45 opacity-70"></div>
          <div className="absolute bottom-0 right-4 w-20 h-20 bg-yellow-300 rounded-full opacity-60"></div>
        </div>

        {/* Text Content */}
        <p className="text-gray-800 font-bold text-center mb-2">No master card added</p>
        <p className="text-gray-500 text-center text-sm">You can add a mastercard and save it for later</p>
      </div>

      {/* Add New Button */}
      <div className="px-4 pb-6">
        <button className="w-full border-2 border-orange-500 text-orange-500 font-bold py-3 rounded-xl hover:bg-orange-50 transition text-lg flex items-center justify-center gap-2">
          <span className="text-xl">+</span> ADD NEW
        </button>
      </div>

      {/* Bottom Section - Total and Pay Button */}
      <div className="border-t border-gray-100 bg-white px-4 py-6 space-y-4">
        {/* Total */}
        <div className="flex items-center gap-2">
          <p className="text-gray-600 font-bold text-sm">TOTAL:</p>
          <p className="text-gray-800 font-bold text-2xl">35.000đ</p>
        </div>

        {/* Pay & Confirm Button */}
        <button className="w-full bg-orange-500 text-white font-bold py-4 rounded-xl hover:bg-orange-600 transition text-lg">
          PAY & CONFIRM
        </button>
      </div>
    </div>
  )
}
