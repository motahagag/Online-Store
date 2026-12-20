import React from 'react'
import Icon from '../../Components/Icon/Icon';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/useI18n';

const DashboardSidebar = ({ activeSection, setActiveSection, onLogout }) => {
  const { t } = useI18n();
    const menuItems = [
      { id: 'overview', icon: 'layout-dashboard', label: 'Overview' },
      { id: 'orders', icon: 'shopping-bag', label: 'My Orders' },
      { id: 'wishlist', icon: 'heart', label: 'Wishlist' },
      { id: 'profile', icon: 'user', label: 'Profile' },
      { id: 'settings', icon: 'settings', label: 'Settings' }
    ];

  return (
     <aside className="lg:col-span-1" data-name="dashboard-sidebar" data-file="components/DashboardSidebar.js">
        <div className="p-6 bg-white shadow-md rounded-xl">
          <h2 className="mb-6 text-xl font-bold">{t("Dashboard")}</h2>
          <nav className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                  activeSection === item.id
                    ? 'bg-[var(--primary-color)] text-white'
                    : 'hover:bg-gray-100'
                }`}
              >
                <Icon name={item.icon} className={`w-5 h-5`} />
                <span className="font-medium">{t(item.label)}</span>
              </button>
            ))}
          </nav>
          <Link
            to="/Logout"
            onClick={onLogout}
            className="flex items-center w-full px-4 py-3 mt-4 space-x-3 text-red-600 transition rounded-lg hover:bg-red-50"
          >
            <Icon name="log-out" className="w-5 h-5" />
            <span className="font-medium">{t("Logout")}</span>
          </Link>
        </div>
      </aside>
  )
}

export default DashboardSidebar;