import { createContext } from 'react';

export const I18nContext = createContext({
  lang: 'en',
  dir: 'ltr',
  t: (key) => key,
  toggleLang: () => {},
  formatPrice: (n) => String(n),
});
