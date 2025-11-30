import React from 'react'

const MenHeader = () => {
  return (
     <div 
        className="relative py-24 bg-center bg-cover" 
        style={{backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=1600)'}}
        data-name="men-header" 
        data-file="components/MenHeader.js"
      >
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <nav className="flex items-center mb-6 space-x-2 text-sm text-gray-300">
            <a href="/" className="transition hover:text-white">Home</a>
            <div className="text-xs icon-chevron-right"></div>
            <span className="font-medium text-white">Men</span>
          </nav>
          <h1 className="mb-4 text-5xl font-bold text-white">Men's Collection</h1>
          <p className="text-xl text-gray-200">Discover style that defines you</p>
        </div>
      </div>
  )
}

export default MenHeader;