import React from 'react'

const AdminHeader = () => {
  return (
     <header className="sticky top-0 z-50 bg-white shadow-sm" data-name="admin-header" data-file="components/AdminHeader.js">
        <div className="px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold text-[var(--primary-color)]">TrendShop Admin</div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 transition rounded-lg hover:bg-gray-100">
                <div className="icon-bell text-xl text-[var(--text-dark)]"></div>
              </button>
              <a href="index.html" className="px-4 py-2 text-[var(--text-light)] hover:text-[var(--primary-color)] transition">
                View Store
              </a>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-[var(--primary-color)] rounded-full flex items-center justify-center">
                  <span className="font-semibold text-white">A</span>
                </div>
                <span className="font-medium">Admin</span>
              </div>
            </div>
          </div>
        </div>
      </header>
  )
}

export default AdminHeader;