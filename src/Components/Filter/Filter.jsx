import React from 'react';
import { useI18n } from '../../i18n/useI18n';

const Filter = ({ selectedCategory, setSelectedCategory, priceRange, setPriceRange }) => {
  const { t, formatPrice } = useI18n();
  const categories = ['All', 'Men', 'Women', 'Accessories', 'Electronics'];

  return (
    <aside className="lg:col-span-1" data-name="filters" data-file="components/Filters.js">
      <div className="sticky p-6 bg-white rounded-lg shadow-md top-20">
        <h3 className="mb-6 text-xl font-bold">{t("Filters")}</h3>
        
        {/* Categories */}
        <div className="mb-8">
          <h4 className="font-semibold mb-4 text-[var(--text-dark)]">{t("Categories")}</h4>
          <div className="space-y-2">
            {categories.map((category) => (
              <label key={category} className="flex items-center cursor-pointer hover:text-[var(--primary-color)] transition">
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === category}
                  onChange={() => setSelectedCategory(category)}
                  className="me-3 w-4 h-4 text-[var(--primary-color)]"
                />
                <span className={selectedCategory === category ? 'font-medium' : ''}>{t(category)}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="mb-8">
          <h4 className="font-semibold mb-4 text-[var(--text-dark)]">{t("Price Range")}</h4>
          <div className="space-y-3">
            <input
              type="range"
              min="0"
              max="5000"
              step="50"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-[var(--text-light)]">
              <span>{formatPrice(priceRange[0])}</span>
              <span>{formatPrice(priceRange[1])}</span>
            </div>
          </div>
        </div>

        {/* Reset */}
        <button
          onClick={() => {
            setSelectedCategory('All');
            setPriceRange([0, 5000]);
          }}
          className="w-full px-4 py-2 transition border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          {t("Reset Filters")}
        </button>
      </div>
    </aside>
  );
};

export default Filter;
