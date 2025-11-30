import React from 'react'

const AdminSidebar = ({activeSection, setActiveSection,onLogout}) => {
    const menuItems = [
      { id: 'dashboard', icon: 'layout-dashboard', label: 'Dashboard' },
      { id: 'products', icon: 'package', label: 'Products' },
      { id: 'orders', icon: 'shopping-bag', label: 'Orders' },
      { id: 'users', icon: 'users', label: 'Users' }
    ];

  return (
    <aside className="w-64 min-h-screen bg-white shadow-sm" data-name="admin-sidebar" data-file="components/AdminSidebar.js">
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                activeSection === item.id
                  ? 'bg-[var(--primary-color)] text-white'
                  : 'hover:bg-gray-100 text-[var(--text-dark)]'
              }`}
            >
              <div className={`icon-${item.icon} text-lg`}></div>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
           <a
            href='/Logout'
            onClick={onLogout}
            className="flex items-center w-full px-4 py-3 mt-4 space-x-3 text-red-600 transition rounded-lg hover:bg-red-50"
          >
            <div className="text-lg icon-log-out"></div>
            <span className="font-medium">Logout</span>
          </a>
        </nav>
      </aside>
  )
}

export default AdminSidebar;