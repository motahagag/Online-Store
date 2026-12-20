import React from 'react'
import { useI18n } from '../../i18n/useI18n';

const OurMission = () => {
  const { t } = useI18n();
  return (
    <section className="py-16 px-4 bg-[var(--primary-color)]" data-name="our-mission" data-file="components/OurMission.js">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="mb-6 text-3xl font-bold">{t("Our Mission")}</h2>
          <p className="text-xl leading-relaxed opacity-90">
            {t("To empower individuals to express their unique style through carefully curated products that combine quality, affordability, and sustainability. We believe everyone deserves access to products that make them feel confident and inspired.")}
          </p>
        </div>
      </section>
  )
}

export default OurMission