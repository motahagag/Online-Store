import React from 'react'

const AccessoriesHeader = () => {
  return (
    <div 
        className="relative py-24 bg-center bg-cover" 
        style={{backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=1600)'}}
        data-name="accessories-header" 
        data-file="components/AccessoriesHeader.js"
      >
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <nav className="flex items-center mb-6 space-x-2 text-sm text-gray-300">
            <a href="/" className="transition hover:text-white">Home</a>
            <div className="text-xs icon-chevron-right"></div>
            <span className="font-medium text-white">Accessories</span>
          </nav>
          <h1 className="mb-4 text-5xl font-bold text-white">Accessories Collection</h1>
          <p className="text-xl text-gray-200">Complete your look with perfect accessories</p>
        </div>
      </div>
  )
}

export default AccessoriesHeader;