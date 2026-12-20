import { useState } from "react";
import { useI18n } from '../../i18n/useI18n';
import { api, auth } from '../../api/client';

const NewsLetters = () => {
  const { t } = useI18n();
     const account = auth.isLoggedIn() ? auth.getUser() : null;
     const [email, setEmail] = useState(account?.email || '');
     const [status, setStatus] = useState({ type: '', text: '' });
     const [sending, setSending] = useState(false);

      const handleSubmit = async (e) => {
      e.preventDefault();
      if (!auth.requireLogin()) return; // لازم تسجيل دخول
      setSending(true);
      setStatus({ type: '', text: '' });
      try {
        await api.subscribe(email);
        setStatus({ type: 'ok', text: t('Thank you for subscribing!') });
        // الإيميل بيفضل ظاهر لأنه إيميل الحساب
      } catch (err) {
        setStatus({ type: 'error', text: err.message });
      } finally {
        setSending(false);
      }
    };

  return (
    <section className="px-4 py-16" data-name="newsletter" data-file="components/Newsletter.js">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-4 text-4xl font-bold">{t("Subscribe to Our Newsletter")}</h2>
          <p className="text-[var(--text-light)] text-lg mb-8">{t("Get the latest updates on new products and upcoming sales")}</p>
          <form onSubmit={handleSubmit} className="flex flex-col justify-center gap-4 sm:flex-row">
            <input 
              type="email" 
              placeholder={t("Enter your email")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              readOnly={Boolean(account)}
              className="flex-1 max-w-md px-6 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
              required
            />
            <button type="submit" disabled={sending} className="px-3 py-3 text-white transition bg-blue-600 rounded-lg hover:bg-blue-700">{t("Subscribe")}</button>
          </form>
          {status.text && (
            <p role={status.type === 'error' ? 'alert' : 'status'} className={`mt-4 text-sm ${status.type === 'error' ? 'text-red-700' : 'text-green-700'}`}>{status.text}</p>
          )}
        </div>
      </section>
  )
}

export default NewsLetters