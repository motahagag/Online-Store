import React from 'react'

const CategoriesHeader = () => {
  return (
    <div className="bg-[var(--bg-light)] py-12" data-name="categories-header" data-file="components/CategoriesHeader.js">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm text-[var(--text-light)] mb-4">
            <a href="/" className="hover:text-[var(--primary-color)] transition">Home</a>
            <div className="text-xs icon-chevron-right"></div>
            <span className="text-[var(--text-dark)] font-medium">Categories</span>
          </nav>
          <h1 className="text-4xl font-bold text-[var(--text-dark)]">Browse Categories</h1>
          <p className="text-[var(--text-light)] mt-2 text-lg">Discover products by category</p>
        </div>
      </div>
  )
}

export default CategoriesHeader;