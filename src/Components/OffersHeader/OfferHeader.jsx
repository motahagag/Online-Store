import React from 'react'
import Icon from '../../Components/Icon/Icon';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/useI18n';

const OfferHeader = () => {
  const { t } = useI18n();
  return (
     <div className="relative bg-linear-to-r from-[var(--primary-color)] to-[var(--secondary-color)] py-16">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <nav className="flex items-center mb-6 space-x-2 text-sm text-white opacity-90">
            <Link to="/" className="transition hover:opacity-100">{t("Home")}</Link>
            <Icon name="chevron-right" className="w-3 h-3" />
            <span className="font-medium">{t("Offers & Discounts")}</span>
          </nav>
          <div className="text-center text-white">
            <div className="inline-flex items-center px-4 py-2 mb-4 bg-white/20 rounded-full">
              <Icon name="zap" className="me-2 w-6 h-6" />
              <span className="font-semibold">{t("Limited Time Offers")}</span>
            </div>
            <h1 className="mb-4 text-5xl font-bold">{t("Amazing Deals & Discounts")}</h1>
            <p className="text-xl opacity-90">{t("Save up to 70% on selected items")}</p>
          </div>
        </div>
      </div>
  )
}

export default OfferHeader;