'use client'

import { X } from 'lucide-react'

export default function OrderSuccessPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="w-full h-full bg-white flex flex-col">
      <div className="px-4 py-4 flex items-center justify-start flex-shrink-0">
        <button
          onClick={() => onNavigate('home')}
          className="p-2 hover:bg-gray-100 rounded-full transition flex items-center justify-center w-10 h-10 bg-gray-100"
        >
          <X size={20} className="text-gray-800" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col items-center justify-center px-6 py-8">
        {/* Success Illustration */}
        <div className="w-40 h-40 mb-6 flex items-center justify-center flex-shrink-0">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            {/* Wallet/Money Illustration */}
            <g>
              {/* Background decorative elements */}
              <circle cx="40" cy="40" r="3" fill="#FFB347" opacity="0.5" />
              <circle cx="160" cy="50" r="2" fill="#FFB347" opacity="0.5" />
              <path d="M 30 80 Q 35 75 40 80" stroke="#FFB347" strokeWidth="1" fill="none" opacity="0.5" />
              <path d="M 150 120 Q 155 115 160 120" stroke="#FFB347" strokeWidth="1" fill="none" opacity="0.5" />

              {/* Main wallet - green/teal */}
              <rect x="50" y="90" width="100" height="70" rx="8" fill="#4ECDC4" />
              <rect x="50" y="90" width="100" height="20" rx="8" fill="#45B8B0" />

              {/* Coin 1 - Yellow */}
              <circle cx="100" cy="70" r="18" fill="#FFD700" />
              <circle cx="100" cy="70" r="16" fill="#FFED4E" />
              <text x="100" y="75" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#FFA500">$</text>

              {/* Coin 2 - Orange */}
              <circle cx="130" cy="85" r="14" fill="#FF9500" />
              <circle cx="130" cy="85" r="12" fill="#FFB347" />
              <text x="130" y="90" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FF7500">$</text>

              {/* Rainbow/Cloud element */}
              <path d="M 60 50 Q 70 40 80 50" stroke="#FF6B9D" strokeWidth="2" fill="none" />
              <path d="M 65 55 Q 75 45 85 55" stroke="#FFA500" strokeWidth="2" fill="none" />

              {/* Stars */}
              <circle cx="140" cy="40" r="2" fill="#FFD700" />
              <circle cx="50" cy="120" r="1.5" fill="#FFD700" />
              <circle cx="160" cy="130" r="2" fill="#FFD700" />
            </g>
          </svg>
        </div>

        {/* Success Message */}
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-3">
          Ordered Successfully !
        </h1>
        <p className="text-gray-500 text-center text-sm leading-relaxed">
          Thank you for choosing us.
          <br />
          Enjoy your meal!
        </p>
      </div>

      <div className="px-4 py-4 space-y-3 flex-shrink-0">
        {/* Track Order Button */}
        <button
          onClick={() => onNavigate('home')}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-lg transition text-base"
        >
          TRACK ORDER
        </button>

        {/* Cancel Order Button */}
        <button
          onClick={() => onNavigate('home')}
          className="w-full bg-gray-300 hover:bg-gray-400 text-white font-bold py-3 rounded-lg transition text-base"
        >
          CANCEL ORDER
        </button>
      </div>
    </div>
  )
}
