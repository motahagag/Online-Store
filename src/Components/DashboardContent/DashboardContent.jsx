import React from 'react'
import Icon from '../../Components/Icon/Icon';
import { api } from '../../api/client'
import { useI18n } from '../../i18n/useI18n';
import { useFavorites } from '../../context/useFavorites';

const DashboardContent = ({ user, activeSection }) => {
    const renderContent = () => {
      switch (activeSection) {
        case 'overview':
          return <OverviewSection user={user} />;
        case 'orders':
          return <OrdersSection />;
        case 'wishlist':
          return <WishlistSection />;
        case 'profile':
          return <ProfileSection user={user} />;
        case 'settings':
          return <SettingsSection />;
        default:
          return <OverviewSection user={user} />;
      }
    }
  return (
     <div className="lg:col-span-3" data-name="dashboard-content" data-file="components/DashboardContent.js">
        {renderContent()}
      </div>
  )
}
const OverviewSection=({user})=>{
  const { t, formatPrice } = useI18n();
  const [orders, setOrders] = React.useState([])
  React.useEffect(() => {
    api.myOrders().then(setOrders).catch(() => {})
  }, [])
  const spent = orders.filter((o) => o.status !== 'Cancelled').reduce((sum, o) => sum + o.total, 0)
  const stats = [
    { icon: 'shopping-bag', label: 'Total Orders', value: String(orders.length), color: 'bg-blue-100', iconColor: 'text-blue-600' },
    { icon: 'dollar-sign', label: 'Total Spent', value: formatPrice(spent), color: 'bg-green-100', iconColor: 'text-green-600' }
  ];
    return(
<div className="space-y-6">
      <div className="p-6 bg-white shadow-md rounded-xl">
        <h2 className="mb-2 text-2xl font-bold">{t("Welcome back,")} {user.name}!</h2>
        <p className="text-[var(--text-light)]">{t("Here's what's happening with your account")}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {stats.map((stat, index) => (
          <div key={index} className="p-6 bg-white shadow-md rounded-xl">
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center mb-4`}>
              <Icon name={stat.icon} className={`w-6 h-6 ${stat.iconColor}`} />
            </div>
            <p className="text-[var(--text-light)] text-sm mb-1">{t(stat.label)}</p>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>

    )
}
const OrdersSection=()=>{
  const { t, formatPrice } = useI18n();
    const [orders, setOrders] = React.useState(null)
    const [error, setError] = React.useState('')
    React.useEffect(() => {
      api.myOrders().then(setOrders).catch((err) => setError(err.message))
    }, [])
    const cancelOrder = async (id) => {
      if (!window.confirm(t('Cancel this order?'))) return
      setError('')
      try {
        const updated = await api.cancelMyOrder(id)
        setOrders((list) => list.map((o) => (o.id === id ? updated : o)))
      } catch (err) {
        setError(err.message)
      }
    }
    return(
      <div className="p-6 bg-white shadow-md rounded-xl">
      <h2 className="mb-6 text-2xl font-bold">{t("My Orders")}</h2>
      {error && <p className="text-red-600">{error}</p>}
      {orders && orders.length === 0 && <p className="text-[var(--text-light)]">{t("You haven't placed any orders yet.")}</p>}
      <div className="space-y-4">
        {(orders || []).map((o) => (
          <div key={o.id} className="p-4 border rounded-lg">
            <div className="flex justify-between font-semibold">
              <span>{t("Order")} #{o.id}</span>
              <span>{t(o.status)}</span>
            </div>
            <p className="text-sm text-[var(--text-light)]">{new Date(o.createdAt).toLocaleDateString()} — {formatPrice(o.total)}</p>
            <ul className="mt-2 text-sm list-disc list-inside">
              {o.items.map((i) => <li key={i.id}>{i.name} × {i.quantity}</li>)}
            </ul>
            {o.status === 'Pending' && (
              <button onClick={() => cancelOrder(o.id)} className="mt-3 text-sm text-red-600 hover:underline">{t('Cancel order')}</button>
            )}
          </div>
        ))}
      </div>
    </div>
    )
}
const WishlistSection=()=>{
  const { t, formatPrice } = useI18n();
  const { favorites, removeFavorite } = useFavorites();
    return(
      <div className="p-6 bg-white shadow-md rounded-xl">
      <h2 className="mb-6 text-2xl font-bold">{t("My Wishlist")}</h2>
      {favorites.length === 0 ? (
        <p className="text-[var(--text-light)]">{t("Your wishlist is empty.")}</p>
      ) : (
        <ul className="space-y-3">
          {favorites.map((f) => (
            <li key={`${f.id}-${f.name}`} className="flex items-center gap-4">
              <img src={f.image} alt={f.name} className="object-cover w-14 h-14 rounded-lg" />
              <div className="flex-1">
                <p className="font-medium">{f.name}</p>
                <p className="text-sm text-[var(--text-light)]">{formatPrice(f.price)}</p>
              </div>
              <button type="button" onClick={() => removeFavorite(f)} className="text-sm text-red-600 hover:text-red-800">{t("remove")}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
    )
}
const ProfileSection= ({ user }) => {
  const { t } = useI18n();
  return (
    <div className="p-6 bg-white shadow-md rounded-xl">
      <h2 className="mb-6 text-2xl font-bold">{t("Profile Information")}</h2>
      <div className="space-y-4">
        <div>
          <label className="block mb-2 text-sm font-medium">{t("Name")}</label>
          <p className="text-lg">{user.name}</p>
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium">{t("Email")}</label>
          <p className="text-lg">{user.email}</p>
        </div>
      </div>
    </div>
  );
}
const  SettingsSection = ()=>{
  const { t } = useI18n();
  return (
    <div className="p-6 bg-white shadow-md rounded-xl">
      <h2 className="mb-6 text-2xl font-bold">{t("Account Settings")}</h2>
      <p className="text-[var(--text-light)]">{t("Manage your account preferences.")}</p>
    </div>
  );
}

export default DashboardContent;