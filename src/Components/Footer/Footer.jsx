import React from "react";
import { ShoppingBagIcon } from "@heroicons/react/24/solid";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/useI18n';

const Footer = () => {
  const { t } = useI18n();
  return (
    <footer className="px-6 mt-10 text-white bg-gray-900 border-t border-gray-800 py-14">
      <div className="mx-auto max-w-7xl">

        {/* Top Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Logo + Description */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-[var(--primary-color)] flex items-center justify-center shadow-md">
                <ShoppingBagIcon className="text-white w-7 h-7" />
              </div>
              <span className="text-2xl font-bold tracking-wide">ShopVerse</span>
            </div>

            <p className="leading-6 text-gray-400">
              {t('footerAbout')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-xl font-bold">{t('quickLinks')}</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/" className="transition hover:text-white">{t('home')}</Link></li>
              <li><Link to="/shop" className="transition hover:text-white">{t('shop')}</Link></li>
              <li><Link to="/categories" className="transition hover:text-white">{t('categories')}</Link></li>
              <li><Link to="/about" className="transition hover:text-white">{t('aboutUs')}</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="mb-4 text-xl font-bold">{t('customerService')}</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/contact" className="transition hover:text-white">{t('contactUs')}</Link></li>
              <li><a href="#" className="transition hover:text-white">{t('shippingInfo')}</a></li>
              <li><a href="#" className="transition hover:text-white">{t('returns')}</a></li>
              <li><a href="#" className="transition hover:text-white">{t('faq')}</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-4 text-xl font-bold">{t('followUs')}</h3>

            <div className="flex gap-4">

              <a
                href="https://www.facebook.com/profile.php?id=61583432050831"
                target="_blank"
                className="w-11 h-11 bg-white rounded-full flex items-center justify-center hover:bg-[var(--primary-color)] transition shadow-md"
              >
                <FaFacebookF className="w-5 h-5 text-gray-900" />
              </a>

              <a
                href="#"
                className="w-11 h-11 bg-white rounded-full flex items-center justify-center hover:bg-[var(--primary-color)] transition shadow-md"
              >
                <FaTwitter className="w-5 h-5 text-gray-900" />
              </a>

              <a
                href="#"
                className="w-11 h-11 bg-white rounded-full flex items-center justify-center hover:bg-[var(--primary-color)] transition shadow-md"
              >
                <FaInstagram className="w-5 h-5 text-gray-900" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Text */}
        <div className="pt-6 mt-10 text-sm text-center text-gray-500 border-t border-gray-800">
          <p>&copy; {new Date().getFullYear()} ShopVerse. {t('rights')}</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
