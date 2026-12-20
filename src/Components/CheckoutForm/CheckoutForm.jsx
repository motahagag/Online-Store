import React from 'react'
import { api, auth } from '../../api/client';
import { useCart } from '../../context/useCart';
import { useI18n } from '../../i18n/useI18n';

const CheckoutForm = ({ setOrderPlaced }) => {
    const { cart, clearCart } = useCart();
    const { t } = useI18n();
    const [error, setError] = React.useState('');
    const [submitting, setSubmitting] = React.useState(false);
    const [formData, setFormData] = React.useState({
      email: '',
      firstName: '',
      lastName: '',
      address: '',
      city: '',
      postalCode: '',
      country: '',
      phone: ''
    });
    const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };
     const handleSubmit = async (e) => {
      e.preventDefault();
      setError('');
      if (cart.length === 0) {
        setError(t('cartEmptyError'));
        return;
      }
      if (!auth.getToken()) {
        setError(t('loginRequired'));
        return;
      }
      setSubmitting(true);
      try {
        // نبعت المنتجات والكميات بس. السعر والإجمالي بيتحسبوا في السيرفر.
        await api.createOrder({
          shipping: {
            email: formData.email,
            firstName: formData.firstName,
            lastName: formData.lastName,
            address: formData.address,
            city: formData.city,
            postalCode: formData.postalCode,
            country: formData.country,
            phone: formData.phone,
          },
          paymentMethod: 'CashOnDelivery',
          items: cart.map((item) => ({ productId: item.id, name: item.name, quantity: item.quantity })),
        });
        clearCart();
        setOrderPlaced(true);
        window.scrollTo(0, 0);
      } catch (err) {
        setError(err.message || t('orderFailed'));
      } finally {
        setSubmitting(false);
      }
    };

  return (
    <div className="p-6 bg-white shadow-md rounded-xl" data-name="checkout-form" data-file="components/CheckoutForm.js">
        <form onSubmit={handleSubmit}>
          <div className="mb-8">
            <h2 className="mb-4 text-xl font-bold">{t('contactInfo')}</h2>
            <input
              type="email"
              name="email"
              placeholder={t('email')}
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
            />
          </div>

          <div className="mb-8">
            <h2 className="mb-4 text-xl font-bold">{t('shippingAddress')}</h2>
            <div className="grid grid-cols-1 gap-4 mb-4 md:grid-cols-2">
              <input
                type="text"
                name="firstName"
                placeholder={t('firstName')}
                value={formData.firstName}
                onChange={handleChange}
                required
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
              />
              <input
                type="text"
                name="lastName"
                placeholder={t('lastName')}
                value={formData.lastName}
                onChange={handleChange}
                required
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
              />
            </div>
            <input
              type="text"
              name="address"
              placeholder={t('address')}
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] mb-4"
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <input
                type="text"
                name="city"
                placeholder={t('city')}
                value={formData.city}
                onChange={handleChange}
                required
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
              />
              <input
                type="text"
                name="postalCode"
                placeholder={t('postalCode')}
                value={formData.postalCode}
                onChange={handleChange}
                required
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
              />
              <input
                type="text"
                name="country"
                placeholder={t('country')}
                value={formData.country}
                onChange={handleChange}
                required
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
              />
            </div>
          </div>

          <div className="mb-8">
            <h2 className="mb-4 text-xl font-bold">{t('paymentMethod')}</h2>
            <input
              type="tel"
              name="phone"
              placeholder={t('phone')}
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
            />
            <p className="p-4 text-sm text-gray-700 rounded-lg bg-gray-50">
              {t('codNotice')}
            </p>
          </div>
          {error && (
            <p role="alert" className="p-3 mt-6 text-sm text-red-700 bg-red-100 rounded-lg">{error}</p>
          )}
          <button type="submit" disabled={submitting} className="w-full py-4 mt-6 text-lg btn-primary disabled:opacity-60">
            {submitting ? t('sending') : t('completeOrder')}
          </button>
        </form>
      </div>
  )
}

export default CheckoutForm;