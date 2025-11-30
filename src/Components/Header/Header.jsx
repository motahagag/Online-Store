import React from 'react';
import {
  UserIcon,
  HeartIcon,
  ShoppingCartIcon,
  BuildingStorefrontIcon,
  ShoppingBagIcon
} from '@heroicons/react/24/outline';

const Header = ({ cartCount = 0 }) => {
  return (
    <header id="Home" className="sticky top-0 z-50 bg-white shadow-sm" data-name="header">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
                    <div className="flex items-center gap-3 cursor-pointer">
            <div className="flex items-center justify-center w-12 h-12 bg-[var(--primary-color)] rounded-lg">
              <ShoppingBagIcon className="text-white w-7 h-7" />
            </div>
            <a href="/" className="text-2xl font-bold text-[var(--primary-color)] hover:opacity-90 transition-opacity">
              Shopverse
            </a>
          </div>

          {/* Navigation */}
          <nav className="items-center hidden space-x-8 md:flex">
            <a href="/" className="text-[var(--text-dark)] hover:text-[var(--primary-color)] font-medium">Home</a>
            <a href="/shop" className="text-[var(--text-dark)] hover:text-[var(--primary-color)] font-medium">Shop</a>
            <a href="/categories" className="text-[var(--text-dark)] hover:text-[var(--primary-color)] font-medium">Categories</a>
            <a href="/about" className="text-[var(--text-dark)] hover:text-[var(--primary-color)] font-medium">About</a>
            <a href="/contact" className="text-[var(--text-dark)] hover:text-[var(--primary-color)] font-medium">Contact</a>
            <a href="/offers" className="text-[var(--text-dark)] hover:text-[var(--primary-color)] font-medium">Offers</a>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <a href="/dashboard" className="p-2 rounded-lg hover:bg-gray-100">
              <UserIcon className="w-6 h-6 text-[var(--text-dark)]" />
            </a>

            <a href="/favorite" className="p-2 rounded-lg hover:bg-gray-100">
              <HeartIcon className="w-6 h-6 text-[var(--text-dark)]" />
            </a>

            <a href="/payment" className="relative p-2 rounded-lg hover:bg-gray-100">
              <ShoppingCartIcon className="w-6 h-6 text-[var(--text-dark)]" />

              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-[var(--secondary-color)] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </a>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
