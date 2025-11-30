import React from 'react'
import Header from '../../Components/Header/Header';
import ProductDetail from '../../Components/ProductDetail/ProductDetail';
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
            <button
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const ProductDetail_Page = () => {
  return (
   <div className="min-h-screen bg-gray-50" data-name="product-detail-app" data-file="product-detail-app.js">
        <Header />
        <ProductDetail />
        <Footer />
      </div>
  )
}

export default ProductDetail_Page;