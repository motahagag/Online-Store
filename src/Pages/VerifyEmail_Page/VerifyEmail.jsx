import React from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Header from '../../Components/Header/Header'
import Footer from '../../Components/Footer/Footer'
import { api } from '../../api/client'
import { useI18n } from '../../i18n/useI18n'

const VerifyEmail = () => {
  const { t } = useI18n()
  const [params] = useSearchParams()
  const token = params.get('token') || ''
  const [state, setState] = React.useState(token ? { status: 'loading', text: '' } : { status: 'error', text: t('Invalid or missing reset link.') })

  React.useEffect(() => {
    if (!token) return undefined
    let off = false
    api.verifyEmail(token)
      .then(() => !off && setState({ status: 'ok', text: t('Your account is activated. You can sign in now.') }))
      .catch((err) => !off && setState({ status: 'error', text: err.message }))
    return () => {
      off = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  return (
    <div className="min-h-screen bg-[var(--bg-light)]">
      <Header />
      <main className="flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md p-8 text-center bg-white shadow-xl rounded-2xl">
          <h1 className="mb-6 text-2xl font-bold">{t('Email verification')}</h1>
          {state.status === 'loading' && <p>{t('Loading...')}</p>}
          {state.status === 'ok' && (
            <>
              <p role="status" className="p-3 mb-6 text-sm text-green-800 bg-green-100 rounded-lg">{state.text}</p>
              <Link to="/Dashboard" className="btn-primary">{t('signIn')}</Link>
            </>
          )}
          {state.status === 'error' && <p role="alert" className="p-3 text-sm text-red-700 bg-red-100 rounded-lg">{state.text}</p>}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default VerifyEmail
