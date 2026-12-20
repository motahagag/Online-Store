import React from 'react'
import { useI18n } from '../../i18n/useI18n';

const FeaturedDeals = () => {
  const { t } = useI18n();
    const [timeLeft, setTimeLeft] = React.useState({
      hours: 23,
      minutes: 45,
      seconds: 30
    });
    
    React.useEffect(() => {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          let { hours, minutes, seconds } = prev;
          seconds--;
          if (seconds < 0) {
            seconds = 59;
            minutes--;
          }
          if (minutes < 0) {
            minutes = 59;
            hours--;
          }
          if (hours < 0) {
            hours = 23;
          }
          return { hours, minutes, seconds };
        });
      }, 1000);
      return () => clearInterval(timer);
    }, []);
  return (
     <section className="py-16 px-4 bg-[var(--bg-light)]" data-name="featured-deals" data-file="components/FeaturedDeals.js">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold">{t("Deal of the Day")}</h2>
            <div className="flex items-center justify-center space-x-4">
              <div className="px-4 py-2 bg-white rounded-lg shadow-md">
                <div className="text-3xl font-bold text-[var(--primary-color)]">{String(timeLeft.hours).padStart(2, '0')}</div>
                <div className="text-xs text-[var(--text-light)]">{t("Hours")}</div>
              </div>
              <div className="text-2xl font-bold">:</div>
              <div className="px-4 py-2 bg-white rounded-lg shadow-md">
                <div className="text-3xl font-bold text-[var(--primary-color)]">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <div className="text-xs text-[var(--text-light)]">{t("Minutes")}</div>
              </div>
              <div className="text-2xl font-bold">:</div>
              <div className="px-4 py-2 bg-white rounded-lg shadow-md">
                <div className="text-3xl font-bold text-[var(--primary-color)]">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <div className="text-xs text-[var(--text-light)]">{t("Seconds")}</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 overflow-hidden bg-white shadow-xl rounded-2xl md:grid-cols-2">
            <div className="overflow-hidden h-96">
              <img 
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800" 
                alt={t("Featured Deal")} 
                className="object-cover w-full h-full"
              />
            </div>
            <div className="flex flex-col justify-center p-8">
              <span className="inline-block px-3 py-1 mb-4 text-sm font-semibold text-red-600 bg-red-100 rounded-full w-fit">{t("70% OFF")}</span>
              <h3 className="mb-4 text-3xl font-bold">Premium Wireless Headphones</h3>
              <p className="text-[var(--text-light)] mb-6">{t("Experience crystal-clear sound with active noise cancellation")}</p>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-bold text-[var(--primary-color)]">$59.99</span>
                <span className="ms-4 text-2xl text-gray-400 line-through">$199.99</span>
              </div>
              <button className="w-full py-4 text-lg btn-primary w-full  px-7 py-3 font-semibold text-white transition-all bg-blue-600 rounded-lg hover:bg-blue-700 hover:opacity-90 transition-all;">{t("Grab This Deal")}</button>
            </div>
          </div>
        </div>
      </section>
  )
}

export default FeaturedDeals;