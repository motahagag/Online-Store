import React,{useState} from 'react'
import Header from '../../Components/Header/Header'
import MenHeader from '../../Components/MenHeader/MenHeader';
import MenCategories from '../../Components/MenCategories/MenCategories';
import MenProducts from '../../Components/MenProducts/MenProducts';
import Footer from '../../Components/Footer/Footer'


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

const Man = () => {
    const [selectedSubcategory, setSelectedSubcategory] = React.useState('All');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [priceRange, setPriceRange] = useState([0, 500]);
  return (
     <div className="min-h-screen bg-white" data-name="men-app" data-file="men-app.js">
        <Header />
        <MenHeader />
        <MenCategories 
          selectedSubcategory={selectedSubcategory}
          setSelectedSubcategory={setSelectedSubcategory}
        />
        <MenProducts selectedSubcategory={selectedSubcategory} />
        <Footer />
      </div>
  )
}
export default Man;