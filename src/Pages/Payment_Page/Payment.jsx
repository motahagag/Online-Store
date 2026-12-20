import React from 'react'
import Icon from '../../Components/Icon/Icon';
import Header from '../../Components/Header/Header';
import PaymentHeader from '../../Components/PaymentHeader/PaymentHeader';
import CheckoutForm from '../../Components/CheckoutForm/CheckoutForm';
import OrderSummary from '../../Components/OrderSummary/OrderSummary';
import Footer from '../../Components/Footer/Footer';
import { useI18n } from '../../i18n/useI18n';
import { Link } from 'react-router-dom';



const Payment = () => {

    const [orderPlaced, setOrderPlaced] = React.useState(false);
  return (
    <div className="min-h-screen bg-[var(--bg-light)]" data-name="payment-app" data-file="payment-app.js">
        <Header />
        <PaymentHeader />
        {!orderPlaced ? (
          <div className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <CheckoutForm setOrderPlaced={setOrderPlaced} />
              </div>
              <div className="lg:col-span-1">
                <OrderSummary />
              </div>
            </div>
          </div>
        ) : (
          <OrderConfirmation />
        )}
        <Footer />
      </div>
  )
}

const OrderConfirmation = ()=>{
    const { t } = useI18n();
    return(
    <div className="max-w-2xl px-4 py-16 mx-auto text-center">
      <div className="p-8 bg-white shadow-lg rounded-2xl">
        <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full">
          <Icon name="check" className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="mb-4 text-3xl font-bold">{t('orderConfirmed')}</h2>
        <p className="text-[var(--text-light)] text-lg mb-8">
          {t('orderThanks')}
        </p>
        <Link to="/" className="inline-block btn-primary">
          {t('continueShopping')}
        </Link>
      </div>
    </div>

);
}

export default Payment;