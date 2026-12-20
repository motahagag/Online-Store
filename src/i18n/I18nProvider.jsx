import React, { useEffect, useMemo, useState } from 'react';
import { I18nContext } from './i18nContext';
import { translations } from './translations';
import { STORE } from '../config';

const LANG_KEY = 'shopverse_lang';

const initialLang = () => {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    /* ignore */
  }
  return STORE.defaultLang === 'ar' ? 'ar' : 'en';
};

export const I18nProvider = ({ children }) => {
  const [lang, setLang] = useState(initialLang);
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang, dir]);

  const value = useMemo(() => {
    const locale = lang === 'ar' ? 'ar-EG' : 'en-EG';
    const currencyFmt = new Intl.NumberFormat(locale, { style: 'currency', currency: STORE.currency });
    return {
      lang,
      dir,
      // لو المفتاح مش موجود بنرجّع الإنجليزي، وبعدها المفتاح نفسه
      t: (key) => translations[lang][key] ?? translations.en[key] ?? key,
      toggleLang: () => setLang((l) => (l === 'ar' ? 'en' : 'ar')),
      formatPrice: (n) => currencyFmt.format(Number(n) || 0),
    };
  }, [lang, dir]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};
