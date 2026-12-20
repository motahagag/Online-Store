import React from 'react'
import Icon from '../../Components/Icon/Icon';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/useI18n';

const LogoutConfirmation = () => {
  const { t } = useI18n();
  return (
     <section className="px-4 py-20" data-name="logout-confirmation" data-file="components/LogoutConfirmation.js">
        <div className="max-w-2xl mx-auto">
          <div className="p-8 text-center bg-white shadow-lg rounded-2xl">
            <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full">
              <Icon name="check-circle" className="w-10 h-10 text-green-600" />
            </div>
            
            <h1 className="mb-4 text-3xl font-bold"> {t("Logged Out")}</h1>
            <p className="text-[var(--text-light)] text-lg mb-8">
              {t("Thank you for visiting ShopVerse. We hope to see you again soon!")}
            </p>

            <div className="space-y-4">
              <Link to="/" className="block sm:inline-block w-full sm:w-auto px-6 py-3 border-2 border-[var(--primary-color)] text-[var(--primary-color)] rounded-lg font-medium hover:bg-[var(--primary-color)] hover:text-white transition-all sm:ms-4">
                {t("Return to Homepage")}
              </Link>
              <Link to="/Dashboard" className="block sm:inline-block w-full sm:w-auto px-6 py-3 border-2 border-[var(--primary-color)] text-[var(--primary-color)] rounded-lg font-medium hover:bg-[var(--primary-color)] hover:text-white transition-all sm:ms-4">
                {t("Sign In Again")}
              </Link>
            </div>

            <div className="pt-8 mt-12 border-t border-gray-200">
              <h3 className="mb-4 text-lg font-semibold">{t("Continue Shopping")}</h3>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                <Link to="/Men" className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition">
                  <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-blue-100 rounded-lg">
                    <Icon name="user" className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="text-sm">{t("Men")}</span>
                </Link>
                <Link to="/Women" className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition">
                  <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-pink-100 rounded-lg">
                    <Icon name="user" className="w-6 h-6 text-pink-600" />
                  </div>
                  <span className="text-sm">{t("Women")}</span>
                </Link>
                <Link to="/Accessories" className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition">
                  <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-purple-100 rounded-lg">
                    <Icon name="watch" className="w-6 h-6 text-purple-600" />
                  </div>
                  <span className="text-sm">{t("Accessories")}</span>
                </Link>
                <Link to="/Electronics" className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition">
                  <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-orange-100 rounded-lg">
                    <Icon name="smartphone" className="w-6 h-6 text-orange-600" />
                  </div>
                  <span className="text-sm">{t("Electronics")}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
    </section>
  )
}

export default LogoutConfirmation;