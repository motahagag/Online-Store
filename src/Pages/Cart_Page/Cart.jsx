import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../../Components/Header/Header'
import Footer from '../../Components/Footer/Footer'
import { useCart } from '../../context/useCart'
import { useI18n } from '../../i18n/useI18n'
import { useStoreSettings } from '../../hooks/useStoreSettings'

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useCart()
  const { t, formatPrice } = useI18n()
  const settings = useStoreSettings()

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = cart.length > 0 ? settings.shippingFee : 0
  const tax = subtotal * settings.taxRate
  const total = subtotal + shipping + tax

  return (
    <div className="min-h-screen bg-[var(--bg-light)]">
      <Header />
      <main className="px-4 py-10 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <h1 className="mb-8 text-3xl font-bold">{t('yourCart')}</h1>

        {cart.length === 0 ? (
          <div className="p-10 text-center bg-white shadow-md rounded-xl">
            <p className="mb-6 text-lg text-[var(--text-light)]">{t('cartEmpty')}</p>
            <Link to="/shop" className="btn-primary">{t('continueShopping')}</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              {cart.map((item) => (
                <div key={`${item.id}-${item.name}`} className="flex items-center gap-4 p-4 bg-white shadow-md rounded-xl">
                  <img src={item.image} alt={item.name} className="object-cover w-24 h-24 rounded-lg" />
                  <div className="flex-1">
                    <h2 className="font-semibold">{item.name}</h2>
                    <p className="text-[var(--text-light)]">{formatPrice(item.price)}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <button
                        type="button"
                        aria-label="-"
                        onClick={() => updateQuantity(item, item.quantity - 1)}
                        className="w-8 h-8 border rounded-lg hover:bg-gray-100"
                      >-</button>
                      <span className="w-6 text-center">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="+"
                        onClick={() => updateQuantity(item, Math.min(99, item.quantity + 1))}
                        className="w-8 h-8 border rounded-lg hover:bg-gray-100"
                      >+</button>
                    </div>
                  </div>
                  <div className="text-end">
                    <p className="font-bold">{formatPrice(item.price * item.quantity)}</p>
                    <button type="button" onClick={() => removeFromCart(item)} className="mt-2 text-sm text-red-600 hover:text-red-800">
                      {t('remove')}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="h-fit p-6 bg-white shadow-md rounded-xl">
              <h2 className="mb-6 text-xl font-bold">{t('orderSummary')}</h2>
              <div className="space-y-3">
                <div className="flex justify-between text-sm"><span>{t('subtotal')}</span><span>{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between text-sm"><span>{t('shipping')}</span><span>{formatPrice(shipping)}</span></div>
                <div className="flex justify-between text-sm"><span>{t('tax')}</span><span>{formatPrice(tax)}</span></div>
                <div className="flex justify-between pt-3 text-lg font-bold border-t"><span>{t('total')}</span><span>{formatPrice(total)}</span></div>
              </div>
              <Link to="/payment" className="block w-full mt-6 text-center btn-primary">{t('checkout')}</Link>
              <Link to="/shop" className="block mt-3 text-sm text-center text-[var(--primary-color)] hover:underline">{t('continueShopping')}</Link>
            </aside>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default Cart
