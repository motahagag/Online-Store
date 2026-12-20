import React from 'react'
import Icon from '../../Components/Icon/Icon';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/useI18n';

const PaymentHeader = () => {
  const { t } = useI18n();
  return (
    <div className="py-8 bg-white border-b" data-name="payment-header" data-file="components/PaymentHeader.js">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm text-[var(--text-light)] mb-4">
            <Link to="/" className="hover:text-[var(--primary-color)] transition">{t("Home")}</Link>
            <Icon name="chevron-right" className="w-3 h-3" />
            <Link to="/shop" className="hover:text-[var(--primary-color)] transition">{t("Shop")}</Link>
            <Icon name="chevron-right" className="w-3 h-3" />
            <span className="text-[var(--text-dark)] font-medium">{t("Checkout")}</span>
          </nav>
          <h1 className="text-3xl font-bold text-[var(--text-dark)]">{t("Secure Checkout")}</h1>
        </div>
      </div>
  )
}

export default PaymentHeader;