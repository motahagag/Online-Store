import React from 'react'
import { useI18n } from '../../i18n/useI18n';
import { api, auth } from '../../api/client';

const ContactForm = () => {
  const { t } = useI18n();
    const account = auth.isLoggedIn() ? auth.getUser() : null;
    const [formData, setFormData] = React.useState({
      name: account?.name || '',
      email: account?.email || '',
      subject: '',
      message: ''
    });
    const [submitted, setSubmitted] = React.useState(false);
    const [error, setError] = React.useState('');
    const [sending, setSending] = React.useState(false);

    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      setError('');
      if (!auth.requireLogin()) return; // لازم تسجيل دخول
      setSending(true);
      try {
        await api.sendContact(formData);
        setSubmitted(true);
        setFormData((f) => ({ ...f, subject: '', message: '' }));
        setTimeout(() => setSubmitted(false), 4000);
      } catch (err) {
        setError(err.message);
      } finally {
        setSending(false);
      }
    };
  return (
     <section className="py-16 px-4 bg-[var(--bg-light)]" data-name="contact-form" data-file="components/ContactForm.js">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">{t("Send Us a Message")}</h2>
            <p className="text-[var(--text-light)] text-lg">{t("Fill out the form below and we'll get back to you soon")}</p>
          </div>

          {submitted && (
            <div className="p-4 mb-6 text-center border border-green-200 rounded-lg bg-green-50">
              <p className="font-medium text-green-800">{t("Thank you! Your message has been sent successfully.")}</p>
            </div>
          )}

          {!account && (
            <p role="status" className="p-4 mb-6 text-sm text-blue-800 bg-blue-100 rounded-lg">{t('Please sign in first to continue')}</p>
          )}

          {error && <p role="alert" className="p-4 mb-6 text-sm text-red-700 bg-red-100 rounded-lg">{error}</p>}

          <form onSubmit={handleSubmit} className="p-8 bg-white shadow-lg rounded-2xl">
            <div className="grid grid-cols-1 gap-6 mb-6 md:grid-cols-2">
              <div>
                <label className="block mb-2 text-sm font-medium">{t("Your Name")}</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium">{t("Your Email")}</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  readOnly={Boolean(account)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="mb-6">
              <label className="block mb-2 text-sm font-medium">{t("Subject")}</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                placeholder={t("How can we help?")}
              />
            </div>
            <div className="mb-6">
              <label className="block mb-2 text-sm font-medium">{t("Message")}</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                placeholder={t("Tell us more about your inquiry...")}
              ></textarea>
            </div>
            <button type="submit" disabled={sending} className="w-full py-4 text-lg btn-primary">
              {sending ? t('sending') : t("Send Message")}
            </button>
          </form>
        </div>
      </section>
  )
}

export default ContactForm;