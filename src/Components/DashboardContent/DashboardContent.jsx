import React from 'react'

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
const stats = [
    { icon: 'shopping-bag', label: 'Total Orders', value: '12', color: 'bg-blue-100', iconColor: 'text-blue-600' },
    { icon: 'heart', label: 'Wishlist Items', value: '8', color: 'bg-pink-100', iconColor: 'text-pink-600' },
    { icon: 'credit-card', label: 'Total Spent', value: '$1,234', color: 'bg-green-100', iconColor: 'text-green-600' }
  ];
    return(
<div className="space-y-6">
      <div className="p-6 bg-white shadow-md rounded-xl">
        <h2 className="mb-2 text-2xl font-bold">Welcome back, {user.name}!</h2>
        <p className="text-[var(--text-light)]">Here's what's happening with your account</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {stats.map((stat, index) => (
          <div key={index} className="p-6 bg-white shadow-md rounded-xl">
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center mb-4`}>
              <div className={`icon-${stat.icon} text-xl ${stat.iconColor}`}></div>
            </div>
            <p className="text-[var(--text-light)] text-sm mb-1">{stat.label}</p>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>

    )
}
const OrdersSection=()=>{
    return(
      <div className="p-6 bg-white shadow-md rounded-xl">
      <h2 className="mb-6 text-2xl font-bold">My Orders</h2>
      <p className="text-[var(--text-light)]">You haven't placed any orders yet.</p>
    </div>
    )
}
const WishlistSection=()=>{
    return(
      <div className="p-6 bg-white shadow-md rounded-xl">
      <h2 className="mb-6 text-2xl font-bold">My Wishlist</h2>
      <p className="text-[var(--text-light)]">Your wishlist is empty.</p>
    </div>
    )
}
const ProfileSection= ({ user }) => {
  return (
    <div className="p-6 bg-white shadow-md rounded-xl">
      <h2 className="mb-6 text-2xl font-bold">Profile Information</h2>
      <div className="space-y-4">
        <div>
          <label className="block mb-2 text-sm font-medium">Name</label>
          <p className="text-lg">{user.name}</p>
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium">Email</label>
          <p className="text-lg">{user.email}</p>
        </div>
      </div>
    </div>
  );
}
const  SettingsSection = ()=>{
  return (
    <div className="p-6 bg-white shadow-md rounded-xl">
      <h2 className="mb-6 text-2xl font-bold">Account Settings</h2>
      <p className="text-[var(--text-light)]">Manage your account preferences.</p>
    </div>
  );
}

export default DashboardContent;