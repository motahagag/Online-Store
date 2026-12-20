import React from 'react'
import Icon from '../../Components/Icon/Icon';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/useI18n';

const AdminSidebar = ({activeSection, setActiveSection,onLogout, badges = {}}) => {
  const { t } = useI18n();
    const menuItems = [
      { id: 'dashboard', icon: 'layout-dashboard', label: 'Dashboard' },
      { id: 'products', icon: 'package', label: 'Products' },
      { id: 'orders', icon: 'shopping-bag', label: 'Orders' },
      { id: 'users', icon: 'users', label: 'Users' },
      { id: 'reviews', icon: 'star', label: 'Reviews' },
      { id: 'messages', icon: 'mail', label: 'Messages' },
      { id: 'subscribers', icon: 'mail-plus', label: 'Subscribers' },
      { id: 'reports', icon: 'chart-bar', label: 'Reports' },
      { id: 'shoppers', icon: 'heart', label: 'Favorites & Carts' },
      { id: 'activity', icon: 'history', label: 'Activity Log' },
      { id: 'settings', icon: 'settings', label: 'Settings' }
    ];

  return (
    <aside className="w-64 min-h-screen bg-white shadow-xs" data-name="admin-sidebar" data-file="components/AdminSidebar.js">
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
              <Icon name={item.icon} className={`w-5 h-5`} />
              <span className="font-medium">{t(item.label)}</span>
              {badges[item.id] > 0 && (
                <span className="px-2 py-0.5 ms-auto text-xs font-bold text-white bg-red-500 rounded-full">{badges[item.id]}</span>
              )}
            </button>
          ))}
           <Link
            to="/Logout"
            onClick={onLogout}
            className="flex items-center w-full px-4 py-3 mt-4 space-x-3 text-red-600 transition rounded-lg hover:bg-red-50"
          >
            <Icon name="log-out" className="w-5 h-5" />
            <span className="font-medium">{t("Logout")}</span>
          </Link>
        </nav>
      </aside>
  )
}

export default AdminSidebar;