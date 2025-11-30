import React from 'react'

const AdminDashboard = () => {
     const stats = [
      { label: 'Total Products', value: '156', icon: 'package', color: 'bg-blue-500' },
      { label: 'Total Orders', value: '1,234', icon: 'shopping-bag', color: 'bg-green-500' },
      { label: 'Total Users', value: '8,492', icon: 'users', color: 'bg-purple-500' },
      { label: 'Revenue', value: '$124,390', icon: 'dollar-sign', color: 'bg-orange-500' }
    ];
  return (
     <div data-name="admin-dashboard" data-file="components/AdminDashboard.js">
        <h1 className="mb-8 text-3xl font-bold">Dashboard Overview</h1>
        
        <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="p-6 bg-white shadow-md rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <div className={`icon-${stat.icon} text-xl text-white`}></div>
                </div>
              </div>
              <p className="text-[var(--text-light)] text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="p-6 bg-white shadow-md rounded-xl">
          <h2 className="mb-4 text-xl font-bold">Recent Activity</h2>
          <p className="text-[var(--text-light)]">Recent orders and updates will appear here</p>
        </div>
      </div>
  )
}

export default AdminDashboard;