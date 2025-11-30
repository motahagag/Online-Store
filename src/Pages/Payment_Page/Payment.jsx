import React from 'react'
import Header from '../../Components/Header/Header';
import PaymentHeader from '../../Components/PaymentHeader/PaymentHeader';
import CheckoutForm from '../../Components/CheckoutForm/CheckoutForm';
import OrderSummary from '../../Components/OrderSummary/OrderSummary';
import Footer from '../../Components/Footer/Footer';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
          <div className="text-center">
            <h1 className="mb-4 text-2xl font-bold text-gray-900">Something went wrong</h1>
            <p className="mb-4 text-gray-600">We're sorry, but something unexpected happened.</p>
            <button onClick={() => window.location.reload()} className="btn-primary">
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}


const Payment = ({ cart, setCart }) => {

    const [orderPlaced, setOrderPlaced] = React.useState(false);
  return (
    <div className="min-h-screen bg-[var(--bg-light)]" data-name="payment-app" data-file="payment-app.js">
        <Header cart={cart} />
        <PaymentHeader />
        {!orderPlaced ? (
          <div className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <CheckoutForm setOrderPlaced={setOrderPlaced} cart={cart} setCart={setCart}/>
              </div>
              <div className="lg:col-span-1">
                <OrderSummary cart={cart} />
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
    return(
    <div className="max-w-2xl px-4 py-16 mx-auto text-center">
      <div className="p-8 bg-white shadow-lg rounded-2xl">
        <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full">
          <div className="text-4xl text-green-600 icon-check"></div>
        </div>
        <h2 className="mb-4 text-3xl font-bold">Order Confirmed!</h2>
        <p className="text-[var(--text-light)] text-lg mb-8">
          Thank you for your purchase. Your order has been confirmed and will be shipped soon.
        </p>
        <a href="index.html" className="inline-block btn-primary">
          Continue Shopping
        </a>
      </div>
    </div>

);
}

export default Payment;