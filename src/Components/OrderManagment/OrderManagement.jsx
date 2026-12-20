import React from 'react'
import { api } from '../../api/client'
import { useI18n } from '../../i18n/useI18n';

const STATUSES = ['Pending', 'Shipped', 'Delivered', 'Cancelled']

const getStatusColor = (status) => {
  switch (status) {
    case 'Pending': return 'bg-yellow-100 text-yellow-800';
    case 'Shipped': return 'bg-blue-100 text-blue-800';
    case 'Delivered': return 'bg-green-100 text-green-800';
    case 'Cancelled': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const OrderManagement = () => {
  const { t, formatPrice } = useI18n();
  const [orders, setOrders] = React.useState([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState('')
  const [openId, setOpenId] = React.useState(null)

  React.useEffect(() => {
    api.allOrders()
      .then(setOrders)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const changeStatus = async (id, status) => {
    try {
      const updated = await api.updateOrderStatus(id, status)
      setOrders((list) => list.map((o) => (o.id === id ? updated : o)))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div data-name="order-management">
      <h1 className="mb-8 text-3xl font-bold">{t("Order Management")}</h1>
      {error && <p role="alert" className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">{error}</p>}
      {loading && <p className="mb-4 text-gray-500">{t("Loading...")}</p>}
      {!loading && orders.length === 0 && !error && <p className="text-gray-500">{t("No orders yet.")}</p>}

      <div className="overflow-hidden bg-white shadow-md rounded-xl">
        <table className="w-full">
          <thead className="bg-[var(--bg-light)]">
            <tr>
              <th className="px-6 py-3 text-sm font-semibold text-start">{t("Order ID")}</th>
              <th className="px-6 py-3 text-sm font-semibold text-start">{t("Customer")}</th>
              <th className="px-6 py-3 text-sm font-semibold text-start">{t("Total")}</th>
              <th className="px-6 py-3 text-sm font-semibold text-start">{t("Status")}</th>
              <th className="px-6 py-3 text-sm font-semibold text-start">{t("Date")}</th>
              <th className="px-6 py-3 text-sm font-semibold text-start">{t("Actions")}</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <React.Fragment key={order.id}>
                <tr className="border-t">
                  <td className="px-6 py-4">#{order.id}</td>
                  <td className="px-6 py-4">{order.customer}</td>
                  <td className="px-6 py-4">{formatPrice(order.total)}</td>
                  <td className="px-6 py-4">
                    <select
                      value={order.status}
                      onChange={(e) => changeStatus(order.id, e.target.value)}
                      className={`px-3 py-1 rounded-full text-sm ${getStatusColor(order.status)}`}
                    >
                      {STATUSES.map((s) => <option key={s} value={s}>{t(s)}</option>)}
                    </select>
                  </td>
                  <td className="px-6 py-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <button onClick={() => setOpenId(openId === order.id ? null : order.id)} className="text-blue-600 hover:text-blue-800">
                      {openId === order.id ? 'Hide' : 'View Details'}
                    </button>
                  </td>
                </tr>
                {openId === order.id && (
                  <tr className="bg-gray-50">
                    <td colSpan={6} className="px-6 py-4 text-sm">
                      <p className="mb-2">{order.shipping.firstName} {order.shipping.lastName} — {order.shipping.phone} — {order.shipping.email}</p>
                      <p className="mb-2">{order.shipping.address}, {order.shipping.city}, {order.shipping.country} {order.shipping.postalCode}</p>
                      <ul className="list-disc list-inside">
                        {order.items.map((i) => (
                          <li key={i.id}>{i.name} × {i.quantity} — {formatPrice((i.unitPrice * i.quantity))}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default OrderManagement;
