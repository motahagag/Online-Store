import React from 'react';
import {
  UserIcon,
  HeartIcon,
  ShoppingCartIcon,
  BuildingStorefrontIcon,
  ShoppingBagIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { useCart } from '../../context/useCart';
import { useI18n } from '../../i18n/useI18n';
import { Link } from 'react-router-dom';

const Header = () => {
  const { cartCount } = useCart();
  const { t, toggleLang } = useI18n();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const navLinks = [
    ['/', 'home'], ['/shop', 'shop'], ['/categories', 'categories'],
    ['/about', 'about'], ['/contact', 'contact'], ['/offers', 'offers'],
  ];
  return (
    <header id="Home" className="sticky top-0 z-50 bg-white shadow-xs" data-name="header">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
                    <div className="flex items-center gap-3 cursor-pointer">
            <div className="flex items-center justify-center w-12 h-12 bg-[var(--primary-color)] rounded-lg">
              <ShoppingBagIcon className="text-white w-7 h-7" />
            </div>
            <Link to="/" className="text-2xl font-bold text-[var(--primary-color)] hover:opacity-90 transition-opacity">
              Shopverse
            </Link>
          </div>

          {/* Navigation */}
          <nav className="items-center hidden space-x-8 md:flex">
            <Link to="/" className="text-[var(--text-dark)] hover:text-[var(--primary-color)] font-medium">{t('home')}</Link>
            <Link to="/shop" className="text-[var(--text-dark)] hover:text-[var(--primary-color)] font-medium">{t('shop')}</Link>
            <Link to="/categories" className="text-[var(--text-dark)] hover:text-[var(--primary-color)] font-medium">{t('categories')}</Link>
            <Link to="/about" className="text-[var(--text-dark)] hover:text-[var(--primary-color)] font-medium">{t('about')}</Link>
            <Link to="/contact" className="text-[var(--text-dark)] hover:text-[var(--primary-color)] font-medium">{t('contact')}</Link>
            <Link to="/offers" className="text-[var(--text-dark)] hover:text-[var(--primary-color)] font-medium">{t('offers')}</Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Link to="/dashboard" className="p-2 rounded-lg hover:bg-gray-100">
              <UserIcon className="w-6 h-6 text-[var(--text-dark)]" />
            </Link>

            <Link to="/favorite" className="p-2 rounded-lg hover:bg-gray-100">
              <HeartIcon className="w-6 h-6 text-[var(--text-dark)]" />
            </Link>

            <button type="button" onClick={toggleLang} className="px-3 py-1 text-sm font-medium border rounded-lg hover:bg-gray-100" aria-label="Language">
              {t('language')}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="p-2 rounded-lg md:hidden hover:bg-gray-100"
              aria-label="Menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
            </button>

            <Link to="/cart" className="relative p-2 rounded-lg hover:bg-gray-100">
              <ShoppingCartIcon className="w-6 h-6 text-[var(--text-dark)]" />

              {cartCount > 0 && (
                <span className="absolute top-0 end-0 bg-[var(--secondary-color)] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

        </div>
      </div>

      {/* منيو الموبايل */}
      {menuOpen && (
        <nav className="border-t md:hidden bg-white" aria-label="Mobile">
          <ul className="px-4 py-2">
            {navLinks.map(([to, key]) => (
              <li key={to}>
                <Link
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  className="block px-2 py-3 font-medium text-[var(--text-dark)] border-b last:border-b-0 hover:text-[var(--primary-color)]"
                >
                  {t(key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
