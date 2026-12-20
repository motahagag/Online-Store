import React from 'react'
import { useI18n } from '../../i18n/useI18n';

const OurStory = () => {
  const { t } = useI18n();
  return (
    <section className="px-4 py-16" data-name="our-story" data-file="components/OurStory.js">
        <div className="max-w-6xl mx-auto">
          <div className="grid items-center grid-cols-1 gap-12 md:grid-cols-2">
            <div>
              <h2 className="mb-6 text-3xl font-bold">{t("Our Story")}</h2>
              <p className="text-[var(--text-light)] text-lg mb-4">
                {t("Founded in 2025, Shopverse started with a simple vision: to make quality fashion and lifestyle products accessible to everyone, everywhere.")}
              </p>
              <p className="text-[var(--text-light)] text-lg mb-4">
                {t("What began as a small online boutique has grown into a thousands of customers seeking the latest trends in fashion, electronics, and accessories.")}
              </p>
              <p className="text-[var(--text-light)] text-lg">
                {t("Today, we continue to uphold our commitment to quality, affordability, and exceptional customer service.")}
              </p>
            </div>
            <div className="overflow-hidden shadow-xl rounded-2xl">
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800" 
                alt={t("Our Store")} 
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>
  )
}

export default OurStory