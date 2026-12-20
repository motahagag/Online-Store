import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CartProvider } from './context/CartProvider.jsx'
import { FavoritesProvider } from './context/FavoritesProvider.jsx'
import UserStateSync from './context/UserStateSync.jsx'
import { I18nProvider } from './i18n/I18nProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <I18nProvider>
      <CartProvider>
        <FavoritesProvider>
          <UserStateSync />
          <App />
        </FavoritesProvider>
      </CartProvider>
    </I18nProvider>
  </StrictMode>,
)
