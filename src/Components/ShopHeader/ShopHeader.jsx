import React, { useState } from 'react';
import Icon from '../../Components/Icon/Icon';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/useI18n';

const ShopHeader = () => {
  const { t } = useI18n();
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="bg-[var(--bg-light)] py-12" data-name="shop-header" data-file="components/ShopHeader.js">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-[var(--text-light)] mb-4">
          <Link to="/" className="hover:text-[var(--primary-color)] transition">{t("Home")}</Link>
          <Icon name="chevron-right" className="w-3 h-3" />
          <span className="text-[var(--text-dark)] font-medium">{t("Shop")}</span>
        </nav>

        {/* Title + Search button */}
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-bold text-[var(--text-dark)]">{t("All Products")}</h1>

        </div>

        <p className="text-[var(--text-light)] mt-2">{t("Discover our complete collection")}</p>
          <button 
            className="p-2 transition rounded-lg hover:bg-gray-200"
            onClick={() => setShowSearch(!showSearch)}
          >
            <Icon name="search" className="w-6 h-6 text-[var(--text-dark)]" />
          </button>
          <br />

        {/* Search input */}
        {showSearch && (
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t("Search products...")}
            className="mt-4 bg-white w-full sm:max-w-md px-4 py-2 border border-gray-300 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
          />
        )}

      </div>
    </div>
  );
};

export default ShopHeader;
