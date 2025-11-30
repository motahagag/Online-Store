import React from 'react'

const OrderManagement = () => {
     const orders = [
      { id: 1001, customer: 'John Doe', total: 249.99, status: 'Pending', date: '2025-11-18' },
      { id: 1002, customer: 'Jane Smith', total: 189.99, status: 'Shipped', date: '2025-11-17' },
      { id: 1003, customer: 'Mike Johnson', total: 399.99, status: 'Delivered', date: '2025-11-16' }
    ];
     const getStatusColor = (status) => {
      switch (status) {
        case 'Pending': return 'bg-yellow-100 text-yellow-800';
        case 'Shipped': return 'bg-blue-100 text-blue-800';
        case 'Delivered': return 'bg-green-100 text-green-800';
        default: return 'bg-gray-100 text-gray-800';
      }
    };

  return (
    <div data-name="order-management" data-file="components/OrderManagement.js">
        <h1 className="mb-8 text-3xl font-bold">Order Management</h1>

        <div className="overflow-hidden bg-white shadow-md rounded-xl">
          <table className="w-full">
            <thead className="bg-[var(--bg-light)]">
              <tr>
                <th className="px-6 py-3 text-sm font-semibold text-left">Order ID</th>
                <th className="px-6 py-3 text-sm font-semibold text-left">Customer</th>
                <th className="px-6 py-3 text-sm font-semibold text-left">Total</th>
                <th className="px-6 py-3 text-sm font-semibold text-left">Status</th>
                <th className="px-6 py-3 text-sm font-semibold text-left">Date</th>
                <th className="px-6 py-3 text-sm font-semibold text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t">
                  <td className="px-6 py-4">#{order.id}</td>
                  <td className="px-6 py-4">{order.customer}</td>
                  <td className="px-6 py-4">${order.total}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">{order.date}</td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:text-blue-800">View Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
  )
}

export default OrderManagement;