import React from 'react'

const ElectronicsHeader = () => {
  return (
    <div 
        className="relative py-24 bg-center bg-cover" 
        style={{backgroundImage: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1600)'}}
        data-name="electronics-header" 
        data-file="components/ElectronicsHeader.js"
      >
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <nav className="flex items-center mb-6 space-x-2 text-sm text-gray-300">
            <a href="/" className="transition hover:text-white">Home</a>
            <div className="text-xs icon-chevron-right"></div>
            <span className="font-medium text-white">Electronics</span>
          </nav>
          <h1 className="mb-4 text-5xl font-bold text-white">Electronics Collection</h1>
          <p className="text-xl text-gray-200">Discover the latest tech innovations</p>
        </div>
      </div>
  )
}

export default ElectronicsHeader;