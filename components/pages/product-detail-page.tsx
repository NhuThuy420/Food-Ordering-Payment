'use client'

import { ChevronLeft, Heart, Truck, Clock, Star } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

interface ProductDetailPageProps {
  onNavigate: (page: string, data?: any) => void
  productId?: number
}

export default function ProductDetailPage({ onNavigate, productId = 1 }: ProductDetailPageProps) {
  const [quantity, setQuantity] = useState(1)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  // Product data
  const product = {
    id: 1,
    name: 'Classic Hotdog',
    price: '35.000đ',
    restaurant: 'Rose Garden',
    rating: 5.0,
    reviews: 70,
    deliveryFree: true,
    deliveryTime: '20 min',
    description:
      'A classic beef sausage served in a soft bun, topped with ketchup and mustard. Delicious, easy to enjoy, and perfect for a quick meal.',
    images: [
      '/classic-hotdog-with-toppings.jpg',
      '/classic-hotdog-with-toppings.jpg',
      '/classic-hotdog-with-toppings.jpg',
    ],
  }

  const images = product.images

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Header with Back Button and Notification */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between bg-white sticky top-0 z-10">
        <button
          onClick={() => onNavigate('home')}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0 hover:bg-gray-100 transition border border-gray-200"
        >
          <ChevronLeft size={20} className="text-gray-700" />
        </button>

        <div className="flex-1" />

        <button className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0 hover:bg-gray-800 transition relative">
          <div className="flex items-center justify-center relative">
            <span className="text-white text-xs">📋</span>
            <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              1
            </span>
          </div>
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-6">
        {/* Image Carousel */}
        <div className="relative w-full bg-gray-100">
          <div className="aspect-square relative overflow-hidden">
            <Image
              src={images[currentImageIndex] || '/placeholder.svg'}
              alt={product.name}
              fill
              className="object-cover"
            />

            {/* Previous Button */}
            <button
              onClick={() =>
                setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition z-10"
            >
              <ChevronLeft size={18} className="text-gray-700" />
            </button>

            {/* Next Button */}
            <button
              onClick={() =>
                setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition z-10"
            >
              <ChevronLeft size={18} className="text-gray-700 rotate-180" />
            </button>

            {/* Image Indicators */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
              {images.map((_, index) => (
                <div
                  key={index}
                  className={`h-1 rounded-full transition ${
                    index === currentImageIndex ? 'bg-white w-6' : 'bg-white/50 w-1'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="px-4 pt-4 pb-4">
          {/* Name and Price */}
          <div className="flex items-start justify-between gap-2 mb-3">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">{product.name}</h1>
              <span className="text-sm text-orange-500 font-semibold">{product.price}</span>
            </div>
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="flex-shrink-0 hover:scale-110 transition"
            >
              <Heart
                size={24}
                className={isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}
              />
            </button>
          </div>

          {/* Restaurant */}
          <div className="flex items-center gap-2 mb-4">
            <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">●</span>
            </div>
            <span className="text-sm text-gray-700 font-medium">{product.restaurant}</span>
          </div>

          {/* Rating, Delivery, Time */}
          <div className="flex items-center gap-6 mb-6 pb-6 border-b border-gray-200">
            {/* Rating */}
            <div className="flex items-center gap-1">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm text-gray-600 font-medium">{product.rating}</span>
            </div>

            {/* Delivery */}
            <div className="flex items-center gap-1">
              <Truck size={16} className="text-gray-600" />
              <span className="text-sm text-gray-600">
                {product.deliveryFree ? 'Free' : 'Paid'}
              </span>
            </div>

            {/* Time */}
            <div className="flex items-center gap-1">
              <Clock size={16} className="text-gray-600" />
              <span className="text-sm text-gray-600">{product.deliveryTime}</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h2 className="text-base font-bold text-gray-900 mb-2">Description:</h2>
            <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
          </div>
        </div>
      </div>

      {/* Bottom Section - Price and Controls */}
      <div className="px-4 py-4 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl font-bold text-gray-900">{product.price}</span>
          <div className="flex-1" />
          <div className="flex items-center gap-3 bg-yellow-400 rounded-full px-4 py-2">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="text-white font-bold text-lg hover:scale-110 transition"
            >
              −
            </button>
            <span className="text-white font-semibold min-w-[24px] text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="text-white font-bold text-lg hover:scale-110 transition"
            >
              +
            </button>
          </div>
        </div>

        <button 
          onClick={() => onNavigate('cart')}
          className="w-full bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-bold py-3 rounded-lg transition"
        >
          ADD TO CART
        </button>
      </div>
    </div>
  )
}
