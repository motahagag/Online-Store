import React from "react";
import AdminHeader from "../../Components/AdminHeader/AdminHeader";
import AdminSidebar from "../../Components/AdminSidebar/AdminSidebar";
import AdminDashboard from "../../Components/AdminDashboard/AdminDashboard";
import ProductManagement from "../../Components/ProductManagement/ProductManagement";
import OrderManagement from "../../Components/OrderManagment/OrderManagement";
import UserManagement from "../../Components/UserManagement/UserManagement";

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

const Admin = () => {
     const [activeSection, setActiveSection] = React.useState('dashboard');
  return (
    <div className="min-h-screen bg-[var(--bg-light)]" data-name="admin-app" data-file="admin-app.js">
        <AdminHeader />
        <div className="flex">
          <AdminSidebar activeSection={activeSection} setActiveSection={setActiveSection} />
          <main className="flex-1 p-8">
            {activeSection === 'dashboard' && <AdminDashboard />}
            {activeSection === 'products' && <ProductManagement />}
            {activeSection === 'orders' && <OrderManagement />}
            {activeSection === 'users' && <UserManagement />}
            
          </main>
        </div>
      </div>
  )
}

export default Admin;