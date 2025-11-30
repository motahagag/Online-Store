import React from 'react'
import { Link } from "react-router-dom";
import './Hero.css'

const Hero = () => {
  return (
    <section className="relative h-[600px] flex items-center justify-center bg-cover bg-center"
      style={{backgroundImage: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600)'}}
    >
    
      <div className="max-w-3xl px-4 text-center text-white">
        <h1 className="mb-6 text-5xl font-bold md:text-6xl">Discover the Latest Trends</h1>
        <p className="mb-8 text-xl text-gray-200 md:text-2xl">Shop the newest arrivals and exclusive collections</p>
        <a href='/shop' className="btn-primary px-6 py-3 font-semibold text-white transition-all bg-blue-600 rounded-lg hover:bg-blue-700 hover:opacity-90 transition-all;">
          Shop Now
        </a>
      </div>
    </section>
  )
}

export default Hero