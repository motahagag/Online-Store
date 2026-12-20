import React from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Header from '../../Components/Header/Header'
import Footer from '../../Components/Footer/Footer'
import { api } from '../../api/client'
import { useI18n } from '../../i18n/useI18n'

const ResetPassword = () => {
  const { t } = useI18n()
  const [params] = useSearchParams()
  const [email, setEmail] = React.useState(params.get('email') || '')
  const [code, setCode] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [confirm, setConfirm] = React.useState('')
  const [error, setError] = React.useState('')
  const [done, setDone] = React.useState(false)
  const [busy, setBusy] = React.useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (password !== confirm) {
      setError(t('Passwords do not match'))
      return
    }
    setBusy(true)
    try {
      await api.resetPassword(email.trim(), code.trim(), password)
      setDone(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg-light)]">
      <Header />
      <main className="flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md p-8 bg-white shadow-xl rounded-2xl">
          <h1 className="mb-6 text-2xl font-bold text-center">{t('Set a new password')}</h1>
          {done ? (
            <div className="text-center">
              <p role="status" className="p-3 mb-6 text-sm text-green-800 bg-green-100 rounded-lg">{t('Password changed. You can sign in now.')}</p>
              <Link to="/Dashboard" className="btn-primary">{t('signIn')}</Link>
            </div>
          ) : (
            (
              <form onSubmit={submit} className="space-y-4">
                <p className="text-sm text-[var(--text-light)]">{t('We sent a 6-digit code to your email. Enter it below with your new password.')}</p>
                {error && <p role="alert" className="p-3 text-sm text-red-700 bg-red-100 rounded-lg">{error}</p>}
                <div>
                  <label htmlFor="em" className="block mb-2 text-sm font-medium">{t('email')}</label>
                  <input id="em" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-4 py-3 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label htmlFor="cd" className="block mb-2 text-sm font-medium">{t('Verification code')}</label>
                  <input id="cd" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} required className="w-full px-4 py-3 text-xl tracking-widest text-center border border-gray-300 rounded-lg" placeholder="••••••" />
                </div>
                <div>
                  <label htmlFor="np" className="block mb-2 text-sm font-medium">{t('New password')}</label>
                  <input id="np" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} className="w-full px-4 py-3 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label htmlFor="cp" className="block mb-2 text-sm font-medium">{t('Confirm password')}</label>
                  <input id="cp" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required minLength={8} className="w-full px-4 py-3 border border-gray-300 rounded-lg" />
                </div>
                <button type="submit" disabled={busy} className="w-full py-3 btn-primary">{busy ? '...' : t('Save')}</button>
              </form>
            )
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default ResetPassword
