import React from 'react'
import Icon from '../../Components/Icon/Icon';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/useI18n';

const AccessoriesHeader = () => {
  const { t } = useI18n();
  return (
    <div 
        className="relative py-24 bg-center bg-cover" 
        style={{backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=1600)'}}
        data-name="accessories-header" 
        data-file="components/AccessoriesHeader.js"
      >
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <nav className="flex items-center mb-6 space-x-2 text-sm text-gray-300">
            <Link to="/" className="transition hover:text-white">{t("Home")}</Link>
            <Icon name="chevron-right" className="w-3 h-3" />
            <span className="font-medium text-white">{t("Accessories")}</span>
          </nav>
          <h1 className="mb-4 text-5xl font-bold text-white">{t("Accessories Collection")}</h1>
          <p className="text-xl text-gray-200">{t("Complete your look with perfect accessories")}</p>
        </div>
      </div>
  )
}

export default AccessoriesHeader;