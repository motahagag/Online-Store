import React from 'react'
import Icon from '../../Components/Icon/Icon';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/useI18n';

const AdminHeader = () => {
  const { t } = useI18n();
  return (
     <header className="sticky top-0 z-50 bg-white shadow-xs" data-name="admin-header" data-file="components/AdminHeader.js">
        <div className="px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold text-[var(--primary-color)]">{t("ShopVerse Admin")}</div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 transition rounded-lg hover:bg-gray-100">
                <Icon name="bell" className="w-6 h-6 text-[var(--text-dark)]" />
              </button>
              <Link to="/" className="px-4 py-2 text-[var(--text-light)] hover:text-[var(--primary-color)] transition">
                {t("View Store")}
              </Link>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-[var(--primary-color)] rounded-full flex items-center justify-center">
                  <span className="font-semibold text-white">A</span>
                </div>
                <span className="font-medium">{t("Admin")}</span>
              </div>
            </div>
          </div>
        </div>
      </header>
  )
}

export default AdminHeader;