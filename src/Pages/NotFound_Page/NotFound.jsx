import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../../Components/Header/Header'
import Footer from '../../Components/Footer/Footer'
import { useI18n } from '../../i18n/useI18n'

const NotFound = () => {
  const { t } = useI18n()
  return (
    <div className="min-h-screen bg-[var(--bg-light)]">
      <Header />
      <main className="px-4 py-24 mx-auto text-center max-w-7xl">
        <h1 className="mb-4 text-6xl font-bold text-[var(--primary-color)]">404</h1>
        <p className="mb-8 text-xl">{t('Page not found')}</p>
        <Link to="/" className="btn-primary">{t('Back to home')}</Link>
      </main>
      <Footer />
    </div>
  )
}

export default NotFound
