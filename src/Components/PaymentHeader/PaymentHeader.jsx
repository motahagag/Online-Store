import React from 'react'

const PaymentHeader = () => {
  return (
    <div className="py-8 bg-white border-b" data-name="payment-header" data-file="components/PaymentHeader.js">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm text-[var(--text-light)] mb-4">
            <a href="index.html" className="hover:text-[var(--primary-color)] transition">Home</a>
            <div className="text-xs icon-chevron-right"></div>
            <a href="shop.html" className="hover:text-[var(--primary-color)] transition">Shop</a>
            <div className="text-xs icon-chevron-right"></div>
            <span className="text-[var(--text-dark)] font-medium">Checkout</span>
          </nav>
          <h1 className="text-3xl font-bold text-[var(--text-dark)]">Secure Checkout</h1>
        </div>
      </div>
  )
}

export default PaymentHeader;