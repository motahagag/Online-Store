import React from 'react'

const LogoutConfirmation = () => {
  return (
     <section className="px-4 py-20" data-name="logout-confirmation" data-file="components/LogoutConfirmation.js">
        <div className="max-w-2xl mx-auto">
          <div className="p-8 text-center bg-white shadow-lg rounded-2xl">
            <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full">
              <div className="text-4xl text-green-600 icon-check-circle"></div>
            </div>
            
            <h1 className="mb-4 text-3xl font-bold"> Logged Out</h1>
            <p className="text-[var(--text-light)] text-lg mb-8">
              Thank you for visiting TrendShop. We hope to see you again soon!
            </p>

            <div className="space-y-4">
              <a href="/" className="block sm:inline-block w-full sm:w-auto px-6 py-3 border-2 border-[var(--primary-color)] text-[var(--primary-color)] rounded-lg font-medium hover:bg-[var(--primary-color)] hover:text-white transition-all sm:ml-4">
                Return to Homepage
              </a>
              <a href="/Dashboard" className="block sm:inline-block w-full sm:w-auto px-6 py-3 border-2 border-[var(--primary-color)] text-[var(--primary-color)] rounded-lg font-medium hover:bg-[var(--primary-color)] hover:text-white transition-all sm:ml-4">
                Sign In Again
              </a>
            </div>

            <div className="pt-8 mt-12 border-t border-gray-200">
              <h3 className="mb-4 text-lg font-semibold">Continue Shopping</h3>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                <a href="men.html" className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition">
                  <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-blue-100 rounded-lg">
                    <div className="text-xl text-blue-600 icon-user"></div>
                  </div>
                  <span className="text-sm">Men</span>
                </a>
                <a href="women.html" className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition">
                  <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-pink-100 rounded-lg">
                    <div className="text-xl text-pink-600 icon-user"></div>
                  </div>
                  <span className="text-sm">Women</span>
                </a>
                <a href="accessories.html" className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition">
                  <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-purple-100 rounded-lg">
                    <div className="text-xl text-purple-600 icon-watch"></div>
                  </div>
                  <span className="text-sm">Accessories</span>
                </a>
                <a href="electronics.html" className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition">
                  <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-orange-100 rounded-lg">
                    <div className="text-xl text-orange-600 icon-smartphone"></div>
                  </div>
                  <span className="text-sm">Electronics</span>
                </a>
              </div>
            </div>
          </div>
        </div>
    </section>
  )
}

export default LogoutConfirmation;