import React from 'react';
import { useI18n } from '../../i18n/useI18n';

// Google Material Icon Component
const MaterialIcon = ({ name, className }) => (
  <span className={`material-icons ${className}`}>
    {name}
  </span>
);

const ElectronicsCategories = ({ selectedSubcategory, setSelectedSubcategory }) => {
  const { t } = useI18n();
  const subcategories = [
    { name: 'All', icon: 'grid_view', color: 'bg-gray-100', iconColor: 'text-gray-600' },
    { name: 'Smartphones', icon: 'smartphone', color: 'bg-blue-100', iconColor: 'text-blue-600' },
    { name: 'Laptops', icon: 'laptop', color: 'bg-purple-100', iconColor: 'text-purple-600' },
    { name: 'Audio', icon: 'headphones', color: 'bg-green-100', iconColor: 'text-green-600' },
    { name: 'Smart Home', icon: 'home', color: 'bg-orange-100', iconColor: 'text-orange-600' }
  ];

  return (
    <section className="py-12 px-4 bg-[var(--bg-light)]">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-6 text-2xl font-bold">{t("Shop by Category")}</h2>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {subcategories.map((category, index) => (
            <button
              key={index}
              onClick={() => setSelectedSubcategory(category.name)}
              className={`p-6 rounded-xl transition ${
                selectedSubcategory === category.name
                  ? 'bg-[var(--primary-color)] text-white shadow-lg'
                  : 'bg-white hover:shadow-md'
              }`}
            >
              <div
                className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mx-auto mb-3 ${
                  selectedSubcategory === category.name ? 'bg-white/20' : ''
                }`}
              >
                <MaterialIcon
                  name={category.icon}
                  className={`text-3xl ${
                    selectedSubcategory === category.name ? 'text-white' : category.iconColor
                  }`}
                />
              </div>

              <h3 className="font-semibold text-center">{t(category.name)}</h3>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ElectronicsCategories;
