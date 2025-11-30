import React from 'react'

const AboutHeader = () => {
  return (
    <div className="bg-[var(--bg-light)] py-12" data-name="about-header" data-file="components/AboutHeader.js">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm text-[var(--text-light)] mb-4">
            <a href="/" className="hover:text-[var(--primary-color)] transition">Home</a>
            <div className="text-xs icon-chevron-right"></div>
            <span className="text-[var(--text-dark)] font-medium">About Us</span>
          </nav>
          <h1 className="text-4xl font-bold text-[var(--text-dark)]">About Shopeverse</h1>
          <p className="text-[var(--text-light)] mt-2 text-lg">Discover our story and what makes us special</p>
        </div>
      </div>
  )
}

export default AboutHeader