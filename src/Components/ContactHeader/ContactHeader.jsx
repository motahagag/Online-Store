import React from 'react'

const ContactHeader = () => {
  return (
     <div className="bg-[var(--bg-light)] py-12" data-name="contact-header" data-file="components/ContactHeader.js">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm text-[var(--text-light)] mb-4">
            <a href="/" className="hover:text-[var(--primary-color)] transition">Home</a>
            <div className="text-xs icon-chevron-right"></div>
            <span className="text-[var(--text-dark)] font-medium">Contact Us</span>
          </nav>
          <h1 className="text-4xl font-bold text-[var(--text-dark)]">Get in Touch</h1>
          <p className="text-[var(--text-light)] mt-2 text-lg">We'd love to hear from you</p>
        </div>
      </div>
  )
}

export default ContactHeader