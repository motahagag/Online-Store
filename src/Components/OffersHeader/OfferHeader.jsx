import React from 'react'

const OfferHeader = () => {
  return (
     <div className="relative bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] py-16">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <nav className="flex items-center mb-6 space-x-2 text-sm text-white opacity-90">
            <a href="/" className="transition hover:opacity-100">Home</a>
            <div className="text-xs icon-chevron-right"></div>
            <span className="font-medium">Offers & Discounts</span>
          </nav>
          <div className="text-center text-white">
            <div className="inline-flex items-center px-4 py-2 mb-4 bg-white rounded-full bg-opacity-20">
              <div className="mr-2 text-xl icon-zap"></div>
              <span className="font-semibold">Limited Time Offers</span>
            </div>
            <h1 className="mb-4 text-5xl font-bold">Amazing Deals & Discounts</h1>
            <p className="text-xl opacity-90">Save up to 70% on selected items</p>
          </div>
        </div>
      </div>
  )
}

export default OfferHeader;