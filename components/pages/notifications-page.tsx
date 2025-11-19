import { ChevronLeft, Bell } from 'lucide-react'

export default function NotificationsPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const notifications = [
    { id: 1, title: 'Order Confirmed', message: 'Your order #12345 has been confirmed', time: '2 mins ago' },
    { id: 2, title: 'Delivery Update', message: 'Your food is on the way!', time: '15 mins ago' },
    { id: 3, title: 'Special Offer', message: 'Get 20% off on your next order', time: '1 hour ago' },
  ]

  return (
    <div className="w-full h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-orange-500 text-white px-4 py-4 flex items-center justify-between">
        <button
          onClick={() => onNavigate('home')}
          className="hover:bg-orange-600 p-2 rounded-lg transition"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold">Notifications</h1>
        <div className="w-8" />
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto">
        {notifications.map((notif) => (
          <div key={notif.id} className="px-4 py-4 border-b border-gray-200 hover:bg-gray-100 transition">
            <div className="flex gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Bell size={18} className="text-orange-500" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-800 text-sm">{notif.title}</h3>
                <p className="text-gray-600 text-xs mt-1">{notif.message}</p>
                <span className="text-gray-500 text-xs mt-1 block">{notif.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
