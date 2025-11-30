import React from 'react'

const AccessoriesCategories = ({ selectedSubcategory, setSelectedSubcategory }) => {
     const subcategories = [
      { name: 'All', icon: 'grid-3x3', color: 'bg-purple-100', iconColor: 'text-purple-600' },
      { name: 'Watches', icon: 'watch', color: 'bg-blue-100', iconColor: 'text-blue-600' },
      { name: 'Bags', icon: 'shopping-bag', color: 'bg-green-100', iconColor: 'text-green-600' },
      { name: 'Sunglasses', icon: 'glasses', color: 'bg-orange-100', iconColor: 'text-orange-600' },
      { name: 'Jewelry', icon: 'gem', color: 'bg-pink-100', iconColor: 'text-pink-600' }
    ];
  return (
     <section className="py-12 px-4 bg-[var(--bg-light)]" data-name="accessories-categories" data-file="components/AccessoriesCategories.js">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-2xl font-bold">Shop by Category</h2>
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
                <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mx-auto mb-3 ${
                  selectedSubcategory === category.name ? 'bg-white bg-opacity-20' : ''
                }`}>
                  <div className={`icon-${category.icon} text-xl ${
                    selectedSubcategory === category.name ? 'text-white' : category.iconColor
                  }`}></div>
                </div>
                <h3 className="font-semibold text-center">{category.name}</h3>
              </button>
            ))}
          </div>
        </div>
      </section>
  )
}

export default AccessoriesCategories;