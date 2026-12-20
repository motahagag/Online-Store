import React from 'react'
import Icon from '../../Components/Icon/Icon';
import { useI18n } from '../../i18n/useI18n';
import { useProducts } from '../../hooks/useProducts';

const CategoryCards = ({ selectedCategory, setSelectedCategory }) => {
  const { t } = useI18n();
  const { products } = useProducts();
  // الأعداد الحقيقية من الداتا بيز (لو السيرفر مش شغال بنعرض الأعداد التقريبية)
  const countFor = (c) => (products ? (c.name === 'All' ? products.length : products.filter((p) => p.category === c.name).length) : c.count);
    const categories = [
      { name: 'All', icon: 'grid-3x3', count: 48, color: 'bg-purple-100', iconColor: 'text-purple-600' },
      { name: 'Men', icon: 'user', count: 12, color: 'bg-blue-100', iconColor: 'text-blue-600' },
      { name: 'Women', icon: 'user', count: 15, color: 'bg-pink-100', iconColor: 'text-pink-600' },
      { name: 'Accessories', icon: 'watch', count: 10, color: 'bg-green-100', iconColor: 'text-green-600' },
      { name: 'Electronics', icon: 'smartphone', count: 11, color: 'bg-orange-100', iconColor: 'text-orange-600' }
    ];
  return (
     <section className="px-4 py-12" data-name="category-cards" data-file="components/CategoryCards.js">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => setSelectedCategory(category.name)}
                className={`p-6  rounded-xl transition ${
                  selectedCategory === category.name
                    ? 'bg-[var(--primary-color)] text-white shadow-lg'
                    : 'bg-white hover:shadow-md'
                }`}
              >
                <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mx-auto mb-3 ${
                  selectedCategory === category.name ? 'bg-white/20' : ''
                }`}>
                  <Icon name={category.icon} className={`w-6 h-6 ${ selectedCategory === category.name ? 'text-white' : category.iconColor }`} />
                </div>
                <h3 className="mb-1 text-lg font-semibold">{t(category.name)}</h3>
                <p className={`text-sm ${selectedCategory === category.name ? 'text-white opacity-90' : 'text-[var(--text-light)]'}`}>
                  {countFor(category)} {t('items')}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>
  )
}

export default CategoryCards