import React from 'react'
import Header from '../../Components/Header/Header';
import AuthModel from '../../Components/AuthModel/AuthModel';
import DashboardSidebar from '../../Components/DashboardSidebar/DashboardSidebar';
import DashboardContent from '../../Components/DashboardContent/DashboardContent';
import Footer from '../../Components/Footer/Footer';
import { api, auth } from '../../api/client';
import { useCart } from '../../context/useCart';


const Dashboard = () => {
    const { clearCart } = useCart();
    const [user, setUser] = React.useState(null);
    const [showAuthModal, setShowAuthModal] = React.useState(false);
    const [activeSection, setActiveSection] = React.useState('overview');

    React.useEffect(() => {
      // نتأكد من التوكن مع السيرفر بدل ما نصدّق أي حاجة متخزنة في المتصفح
      if (!auth.getToken()) {
        setShowAuthModal(true);
        return;
      }
      api.me()
        .then((me) => {
          auth.save({ token: auth.getToken(), user: me });
          setUser(me);
        })
        .catch(() => {
          auth.clear();
          setShowAuthModal(true);
        });
    }, []);

    const handleLogout = () => {
      auth.clear();
      clearCart();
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