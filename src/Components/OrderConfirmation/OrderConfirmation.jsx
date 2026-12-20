import React from 'react'
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/useI18n';


const OrderConfirmation = () => {
  const { t, formatPrice } = useI18n();
    const orderId = Math.floor(Math.random() * 1000000);
      const orderedItems = [
    { name: 'Classic White Sneakers', price: 89.99, quantity: 1, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=100' },
    { name: 'Wireless Headphones', price: 199.99, quantity: 1, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100' },
  ];
  
  const subtotal = orderedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 10;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-12 bg-gray-50">
      <div className="max-w-lg p-8 text-center bg-white shadow-lg rounded-xl">
        <div className="mb-4 text-5xl text-green-500">✅</div>
        <h1 className="mb-2 text-3xl font-bold">{t("Order Confirmed!")}</h1>
        <p className="mb-6 text-gray-600">{t("Thank you for your purchase.")}</p>

        <div className="p-4 mb-6 text-start bg-gray-100 rounded-lg">
          <p className="mb-2 font-semibold text-gray-800">{t("Order ID:")} <span className="text-[var(--primary-color)]">#{orderId}</span></p>
          <ul className="divide-y divide-gray-200">
            {orderedItems.map((item, index) => (
              <li key={index} className="flex items-center py-2">
                <img src={item.image} alt={item.name} className="object-cover w-12 h-12 me-3 rounded-md" />
                <div className="flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-500">x{item.quantity}</p>
                </div>
                <p className="font-semibold">{formatPrice(item.price)}</p>
              </li>
            ))}
          </ul>
          <hr className="my-3" />
          <p className="flex justify-between"><span>{t("Subtotal:")}</span><span>{formatPrice(subtotal)}</span></p>
          <p className="flex justify-between"><span>{t("Shipping:")}</span><span>{formatPrice(shipping)}</span></p>
          <p className="flex justify-between"><span>{t("Tax:")}</span><span>{formatPrice(tax)}</span></p>
          <p className="flex justify-between mt-2 text-lg font-bold"><span>{t("Total:")}</span><span>{formatPrice(total)}</span></p>
        </div>

        <Link to="/shop" className="btn-primary px-6 py-3 bg-[var(--primary-color)] text-white rounded-lg font-medium hover:opacity-90 transition-all">
          {t("Continue Shopping")}
        </Link>
      </div>
    </div>
  )
}

export default OrderConfirmation;