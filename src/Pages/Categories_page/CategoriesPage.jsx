import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from '../../Components/Header/Header';
import CategoriesHeader from '../../Components/CategoriesHeader/CategoriesHeader';
import CategoryCards from '../../Components/CategoryCards/CategoryCards';
import CategoryProducts from '../../Components/CategoryProducts/CategoryProducts';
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
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
          <div className="text-center">
            <h1 className="mb-4 text-2xl font-bold text-gray-900">Something went wrong</h1>
            <p className="mb-4 text-gray-600">We're sorry, but something unexpected happened.</p>
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="btn-primary"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}


const CategoriesPage = () => {
    const [selectedCategory, setSelectedCategory] = React.useState('All');
  return (
     <div className="min-h-screen bg-white">
      <Header />
      <CategoriesHeader />
      <CategoryCards selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
      <CategoryProducts selectedCategory={selectedCategory} />
      <Footer />
    </div>
  )

}


export default CategoriesPage