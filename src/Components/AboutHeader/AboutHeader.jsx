import React from 'react'
import Icon from '../../Components/Icon/Icon';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/useI18n';

const AboutHeader = () => {
  const { t } = useI18n();
  return (
    <div className="bg-[var(--bg-light)] py-12" data-name="about-header" data-file="components/AboutHeader.js">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm text-[var(--text-light)] mb-4">
            <Link to="/" className="hover:text-[var(--primary-color)] transition">{t("Home")}</Link>
            <Icon name="chevron-right" className="w-3 h-3" />
            <span className="text-[var(--text-dark)] font-medium">{t("About Us")}</span>
          </nav>
          <h1 className="text-4xl font-bold text-[var(--text-dark)]">{t("About Shopeverse")}</h1>
          <p className="text-[var(--text-light)] mt-2 text-lg">{t("Discover our story and what makes us special")}</p>
        </div>
      </div>
  )
}

export default AboutHeader