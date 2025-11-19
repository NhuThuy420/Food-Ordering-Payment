'use client'
import { useState } from 'react'
import FoodDeliveryHome from '@/components/food-delivery-home'
import MenuPage from '@/components/pages/menu-page'
import CartPage from '@/components/pages/cart-page'
import NotificationsPage from '@/components/pages/notifications-page'
import ProductDetailPage from '@/components/pages/product-detail-page'
import PaymentPage from '@/components/pages/payment-page'
import PaymentMastercardPage from '@/components/pages/payment-mastercard-page'
import PaymentCashConfirmationPage from '@/components/pages/payment-cash-confirmation-page'
import OrderSuccessPage from '@/components/pages/order-success-page'

export default function Page() {
  const [currentPage, setCurrentPage] = useState('home')

  return (
    <main className="w-full h-screen bg-background flex items-center justify-center">
      <div className="w-[390px] h-[844px] bg-white overflow-hidden flex flex-col">
        {currentPage === 'home' && <FoodDeliveryHome onNavigate={setCurrentPage} />}
        {currentPage === 'menu' && <MenuPage onNavigate={setCurrentPage} />}
        {currentPage === 'cart' && <CartPage onNavigate={setCurrentPage} />}
        {currentPage === 'notifications' && <NotificationsPage onNavigate={setCurrentPage} />}
        {currentPage === 'product' && <ProductDetailPage onNavigate={setCurrentPage} />}
        {currentPage === 'payment' && <PaymentPage onNavigate={setCurrentPage} />}
        {currentPage === 'payment-mastercard' && <PaymentMastercardPage onNavigate={setCurrentPage} />}
        {currentPage === 'payment-cash-confirmation' && <PaymentCashConfirmationPage onNavigate={setCurrentPage} />}
        {currentPage === 'order-success' && <OrderSuccessPage onNavigate={setCurrentPage} />}
      </div>
    </main>
  )
}
