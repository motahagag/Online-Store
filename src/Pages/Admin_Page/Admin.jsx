import React from "react";
import AdminHeader from "../../Components/AdminHeader/AdminHeader";
import AdminSidebar from "../../Components/AdminSidebar/AdminSidebar";
import AdminDashboard from "../../Components/AdminDashboard/AdminDashboard";
import ProductManagement from "../../Components/ProductManagement/ProductManagement";
import OrderManagement from "../../Components/OrderManagment/OrderManagement";
import UserManagement from "../../Components/UserManagement/UserManagement";
import AdminSubscribers from "../../Components/AdminTools/AdminSubscribers";
import AdminReviews from "../../Components/AdminTools/AdminReviews";
import AdminMessages from "../../Components/AdminTools/AdminMessages";
import AdminReports from "../../Components/AdminTools/AdminReports";
import AdminShoppers from "../../Components/AdminTools/AdminShoppers";
import AdminActivity from "../../Components/AdminTools/AdminActivity";
import AdminSettings from "../../Components/AdminTools/AdminSettings";
import { useAdminAlerts } from "../../Components/AdminTools/useAdminAlerts";
import NotFound from "../NotFound_Page/NotFound";
import { auth } from "../../api/client";
import { useI18n } from '../../i18n/useI18n';


const Admin = () => {
  const { t } = useI18n();
  const { counts, toast, dismiss } = useAdminAlerts();
     const [activeSection, setActiveSection] = React.useState('dashboard');
     const user = auth.getUser();
     // الحماية الحقيقية في السيرفر. لغير الأدمن بنعرض صفحة 404 عادية عشان اللوحة متبانش إنها موجودة
     if (!auth.isLoggedIn() || user?.role !== 'Admin') return <NotFound />;
  return (
    <div className="min-h-screen bg-[var(--bg-light)]" data-name="admin-app" data-file="admin-app.js">
        <AdminHeader />
        {toast && (
          <div role="status" className="fixed z-50 flex items-center gap-4 px-5 py-3 text-white bg-green-600 shadow-lg rounded-xl top-4 end-4">
            <span className="font-medium">
              {toast.kind === 'order' ? t('New order received!') : t('New message received!')} ({toast.count})
            </span>
            <button
              onClick={() => { setActiveSection(toast.kind === 'order' ? 'orders' : 'messages'); dismiss(); }}
              className="underline"
            >
              {t('View')}
            </button>
            <button onClick={dismiss} aria-label={t('Close')} className="text-xl leading-none">×</button>
          </div>
        )}
        <div className="flex">
          <AdminSidebar activeSection={activeSection} setActiveSection={setActiveSection} badges={{ orders: counts.pendingOrders, messages: counts.unreadMessages }} />
          <main className="flex-1 p-8">
            {activeSection === 'dashboard' && <AdminDashboard goTo={setActiveSection} />}
            {activeSection === 'products' && <ProductManagement />}
            {activeSection === 'orders' && <OrderManagement />}
            {activeSection === 'users' && <UserManagement />}
            {activeSection === 'reviews' && <AdminReviews />}
            {activeSection === 'messages' && <AdminMessages />}
            {activeSection === 'subscribers' && <AdminSubscribers />}
            {activeSection === 'reports' && <AdminReports />}
            {activeSection === 'shoppers' && <AdminShoppers />}
            {activeSection === 'activity' && <AdminActivity />}
            {activeSection === 'settings' && <AdminSettings />}
            
          </main>
        </div>
      </div>
  )
}

export default Admin;