'use client'

import { Search, Menu, ShoppingCart, ChevronDown } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

interface FoodItem {
  id: number
  image: string
  category: string
  name: string
  price: string
  rating: number
  reviews: number
}

const foodItems: FoodItem[] = [
  {
    id: 1,
    image: '/classic-hotdog-with-toppings.jpg',
    category: 'Hotdog',
    name: 'Classic Hotdog',
    price: '35.000đ',
    rating: 5,
    reviews: 70,
  },
  {
    id: 2,
    image: '/cheese-beef-burger.jpg',
    category: 'Burger',
    name: 'Cheese Beef Burger',
    price: '70.000đ',
    rating: 5,
    reviews: 81,
  },
  {
    id: 3,
    image: '/crispy-fried-chicken-burger.jpg',
    category: 'Burger',
    name: 'Crispy Chicken Burger',
    price: '55.000đ',
    rating: 5,
    reviews: 65,
  },
  {
    id: 4,
    image: '/delicious-pizza.png',
    category: 'Pizza',
    name: 'Pepperoni Pizza',
    price: '80.000đ',
    rating: 5,
    reviews: 92,
  },
]

const categories = [
  { id: 1, name: 'All', icon: '🍕', color: 'bg-yellow-100' },
  { id: 2, name: 'Hot Dog', icon: '🌭', color: 'bg-pink-100' },
  { id: 3, name: 'Burger', icon: '🍔', color: 'bg-orange-100' },
]

export default function FoodDeliveryHome({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('All')

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-4 pt-3 pb-4 flex items-center justify-between bg-white sticky top-0 z-10">
        <button
          onClick={() => onNavigate('menu')}
          className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 hover:bg-gray-200 transition"
        >
          <Menu size={20} className="text-gray-700" />
        </button>

        {/* Location Section with Dropdown */}
        <div className="flex-1 flex flex-col items-center px-4">
          <span className="text-xs text-orange-500 font-bold tracking-wide">DELIVER TO</span>
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
            <span className="text-sm text-gray-800 font-medium">Sayes office</span>
            <ChevronDown size={16} className={`text-gray-600 transition ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </div>
        </div>

        <button
          onClick={() => onNavigate('cart')}
          className="relative flex-shrink-0 hover:opacity-80 transition"
        >
          <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center relative">
            <ShoppingCart size={18} className="text-white" />
            <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              1
            </span>
          </div>
        </button>
      </div>

      {/* Greeting */}
      <div className="px-4 py-3">
        <h1 className="text-base text-gray-800">
          Hey Halal, <span className="font-bold">Good Afternoon!</span>
        </h1>
      </div>

      {/* Search Bar */}
      <div className="px-4 pb-4">
        <div className="flex items-center gap-3 bg-gray-100 rounded-lg px-3 py-3">
          <Search size={18} className="text-gray-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search dishes, categories"
            className="bg-transparent flex-1 outline-none text-sm text-gray-600 placeholder-gray-400"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 pb-4">
        <h2 className="text-base font-bold text-gray-800 mb-3">All Categories</h2>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.name)}
              className={`${category.color} rounded-full px-4 py-2 min-w-max flex items-center gap-2 flex-shrink-0 hover:shadow-md transition`}
            >
              <span className="text-lg">{category.icon}</span>
              <span className="text-sm font-medium text-gray-800">{category.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Food Items Grid */}
      <div className="px-4 flex-1 overflow-y-auto pb-4">
        <div className="grid grid-cols-2 gap-3">
          {foodItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate('product')}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
            >
              {/* Image */}
              <div className="w-full aspect-square bg-gray-200 relative overflow-hidden rounded-2xl">
                <Image
                  src={item.image || '/placeholder.svg'}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-3">
                {/* Rating */}
                <div className="flex items-center gap-1 mb-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xs">
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-gray-500">({item.reviews})</span>
                </div>

                {/* Category */}
                <p className="text-xs text-gray-500 mb-1">{item.category}</p>

                {/* Name */}
                <h3 className="text-sm font-bold text-gray-800 mb-2 line-clamp-2">
                  {item.name}
                </h3>

                {/* Price & Cart */}
                <div className="flex items-center justify-between">
                  <span className="text-orange-500 font-bold text-sm">{item.price}</span>
                  <button className="bg-orange-500 text-white p-1 rounded-lg hover:bg-orange-600 active:scale-95 transition">
                    <ShoppingCart size={16} />
                  </button>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
