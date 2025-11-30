import React from 'react'


const OrderSummary = ({cart}) => {
    
    const cartItems = cart || [];
    const subtotal = cartItems.length > 0 ? cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) : 0;
    const shipping = cartItems.length > 0 ? 10.00 : 0;
    const tax = subtotal > 0 ? subtotal * 0.1 : 0;
    const total = subtotal + shipping + tax;
  return (
    <div className="sticky p-6 bg-white shadow-md rounded-xl top-24" data-name="order-summary" data-file="components/OrderSummary.js">
        <h2 className="mb-6 text-xl font-bold">Order Summary</h2>
        
        <div className="mb-6 space-y-4">
          {cartItems.map((item, index) => (
            <div key={index} className="flex items-center space-x-4">
              <img src={item.image} alt={item.name} className="object-cover w-16 h-16 rounded-lg" />
              <div className="flex-1">
                <h3 className="text-sm font-medium">{item.name}</h3>
                <p className="text-xs text-[var(--text-light)]">Qty: {item.quantity || 1}</p>
              </div>
              <p className="font-semibold">${item.price}</p>
            </div>
          ))}
        </div>

        <div className="pt-4 space-y-3 border-t">
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-light)]">Subtotal</span>
            <span className="font-medium">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-light)]">Shipping</span>
            <span className="font-medium">${shipping.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-light)]">Tax</span>
            <span className="font-medium">${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between pt-3 text-lg font-bold border-t">
            <span>Total</span>
            <span className="text-[var(--primary-color)]">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
  )
}

export default OrderSummary;