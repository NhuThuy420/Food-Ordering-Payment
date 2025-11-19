import { ChevronLeft, Settings, LogOut } from 'lucide-react'

export default function MenuPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const menuItems = [
    { id: 1, label: 'My Orders', icon: '📋' },
    { id: 2, label: 'Favorites', icon: '❤️' },
    { id: 3, label: 'Account', icon: '👤' },
    { id: 4, label: 'Settings', icon: '⚙️' },
    { id: 5, label: 'Help & Support', icon: '🆘' },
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
        <h1 className="text-lg font-bold">Menu</h1>
        <div className="w-8" />
      </div>

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className="w-full px-4 py-4 border-b border-gray-200 flex items-center gap-4 hover:bg-gray-100 transition"
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="text-base text-gray-800 font-medium">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Logout Button */}
      <div className="px-4 py-4 border-t border-gray-200">
        <button className="w-full bg-red-500 text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-red-600 transition">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  )
}
