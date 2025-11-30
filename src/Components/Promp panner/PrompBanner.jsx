import React from 'react'
import { Link } from "react-router-dom";
const PrompBanner = () => {
  return (
     <section 
        className="relative flex items-center justify-center my-16 bg-center bg-cover h-80"
        style={{backgroundImage: 'linear-gradient(rgba(37,99,235,0.9), rgba(37,99,235,0.9)), url(https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=1600)'}}
        data-name="promo-banner" 
        data-file="components/PromoBanner.jsx"
      >
        <div className="max-w-3xl px-4 text-center text-white">
          <h2 className="mb-4 text-5xl font-bold">50% Off Winter Collection</h2>
          <p className="mb-8 text-xl">Limited time offer on selected items</p>
          <a href='/Offers' className="btn-secondary px-6 py-3 bg-[var(--secondary-color)] text-white rounded-lg font-medium hover:opacity-90 transition-all">Shop the Sale</a >
        </div>
      </section>
  )
}

export default PrompBanner