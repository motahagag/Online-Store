import React, { useState } from 'react';

const ShopHeader = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="bg-[var(--bg-light)] py-12" data-name="shop-header" data-file="components/ShopHeader.js">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-[var(--text-light)] mb-4">
          <a href="/" className="hover:text-[var(--primary-color)] transition">Home</a>
          <div className="text-xs icon-chevron-right"></div>
          <span className="text-[var(--text-dark)] font-medium">Shop</span>
        </nav>

        {/* Title + Search button */}
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-bold text-[var(--text-dark)]">All Products</h1>

        </div>

        <p className="text-[var(--text-light)] mt-2">Discover our complete collection</p>
          <button 
            className="p-2 transition rounded-lg hover:bg-gray-200"
            onClick={() => setShowSearch(!showSearch)}
          >
            <div className="icon-search text-xl text-[var(--text-dark)]"></div>
          </button>
          <br />

        {/* Search input */}
        {showSearch && (
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products..."
            className="mt-4 bg-white w-full sm:max-w-md px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
          />
        )}

      </div>
    </div>
  );
};

export default ShopHeader;
