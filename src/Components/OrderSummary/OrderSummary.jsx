import React from 'react'
import { useCart } from '../../context/useCart';
import { useI18n } from '../../i18n/useI18n';
import { useStoreSettings } from '../../hooks/useStoreSettings';


const OrderSummary = () => {
    const { cart: cartItems } = useCart();
    const { t, formatPrice } = useI18n();
    const settings = useStoreSettings();
    const subtotal = cartItems.length > 0 ? cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) : 0;
    const shipping = cartItems.length > 0 ? settings.shippingFee : 0;
    const tax = subtotal > 0 ? subtotal * settings.taxRate : 0;
    const total = subtotal + shipping + tax;
  return (
    <div className="sticky p-6 bg-white shadow-md rounded-xl top-24" data-name="order-summary" data-file="components/OrderSummary.js">
        <h2 className="mb-6 text-xl font-bold">{t('orderSummary')}</h2>
        
        <div className="mb-6 space-y-4">
          {cartItems.map((item, index) => (
            <div key={item.id ?? index} className="flex items-center space-x-4">
              <img src={item.image} alt={item.name} className="object-cover w-16 h-16 rounded-lg" />
              <div className="flex-1">
                <h3 className="text-sm font-medium">{item.name}</h3>
                <p className="text-xs text-[var(--text-light)]">{t('qty')}: {item.quantity || 1}</p>
              </div>
              <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
            </div>
          ))}
        </div>

        <div className="pt-4 space-y-3 border-t">
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-light)]">{t('subtotal')}</span>
            <span className="font-medium">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-light)]">{t('shipping')}</span>
            <span className="font-medium">{formatPrice(shipping)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-light)]">{t('tax')}</span>
            <span className="font-medium">{formatPrice(tax)}</span>
          </div>
          <div className="flex justify-between pt-3 text-lg font-bold border-t">
            <span>{t('total')}</span>
            <span className="text-[var(--primary-color)]">{formatPrice(total)}</span>
          </div>
        </div>
      </div>
  )
}

export default OrderSummary;