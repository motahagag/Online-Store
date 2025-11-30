import React from 'react'
import Header from '../../Components/Header/Header';
import AuthModel from '../../Components/AuthModel/AuthModel';
import DashboardSidebar from '../../Components/DashboardSidebar/DashboardSidebar';
import DashboardContent from '../../Components/DashboardContent/DashboardContent';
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
const Dashboard = () => {
    const [user, setUser] = React.useState(null);
    const [showAuthModal, setShowAuthModal] = React.useState(false);
    const [activeSection, setActiveSection] = React.useState('overview');

    React.useEffect(() => {
      const savedUser = localStorage.getItem('Shopverse_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      } else {
        setShowAuthModal(true);
      }
    }, []);

    const handleLogout = () => {
      localStorage.removeItem('trendshop_user');
      setUser(null);
      setShowAuthModal(true);
    };
    
  return (
    <div className="min-h-screen bg-[var(--bg-light)]" data-name="dashboard-app" data-file="dashboard-app.js">
        <Header />
        {!user ? (
          <AuthModel 
            showAuthModal={showAuthModal}
            setShowAuthModal={setShowAuthModal}
            setUser={setUser}
          />
        ) : (
          <div className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
              <DashboardSidebar 
                activeSection={activeSection}
                setActiveSection={setActiveSection}
                onLogout={handleLogout}
              />
              <DashboardContent 
                user={user}
                activeSection={activeSection}
              />
            </div>
          </div>
        )}
        <Footer />
        </div>
  )
}

export default Dashboard