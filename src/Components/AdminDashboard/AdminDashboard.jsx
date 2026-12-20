import React from 'react'
import Icon from '../../Components/Icon/Icon';
import { api } from '../../api/client'
import { useI18n } from '../../i18n/useI18n';
import { formatDateTime } from '../../utils/date';
import { BarChart, Card } from '../AdminTools/adminUi';
import { ACTION_LABELS } from '../AdminTools/actionLabels';

const AdminDashboard = ({ goTo = () => {} }) => {
  const { t, lang, formatPrice } = useI18n();
  const [data, setData] = React.useState(null)
  const [unread, setUnread] = React.useState(0)
  const [recent, setRecent] = React.useState([])
  const [visits, setVisits] = React.useState(null)
  const [error, setError] = React.useState('')
  React.useEffect(() => {
    api.stats().then(setData).catch((err) => setError(err.message))
    api.messages().then((list) => setUnread(list.filter((m) => !m.isRead).length)).catch(() => {})
    api.activity(8).then(setRecent).catch(() => {})
    api.visitsReport(30).then(setVisits).catch(() => {})
  }, [])
  const fmt = (n) => (n === undefined ? '—' : Number(n).toLocaleString())
  const stats = [
    { label: 'Total Products', value: fmt(data?.products), icon: 'package', color: 'bg-blue-500' },
    { label: 'Total Orders', value: fmt(data?.orders), icon: 'shopping-bag', color: 'bg-green-500' },
    { label: 'Total Users', value: fmt(data?.users), icon: 'users', color: 'bg-purple-500' },
    { label: 'Revenue', value: data ? formatPrice(data.revenue) : '—', icon: 'dollar-sign', color: 'bg-orange-500' }
  ];
  return (
     <div data-name="admin-dashboard" data-file="components/AdminDashboard.js">
        <h1 className="mb-8 text-3xl font-bold">{t("Dashboard Overview")}</h1>
        {error && <p role="alert" className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">{error}</p>}
        
        <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="p-6 bg-white shadow-md rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon name={stat.icon} className={`w-6 h-6 text-white`} />
                </div>
              </div>
              <p className="text-[var(--text-light)] text-sm mb-1">{t(stat.label)}</p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        {visits && (
          <Card title={t('Visitors')} className="mb-8">
            <div className="grid grid-cols-2 gap-4 mb-6 md:grid-cols-4">
              <div><p className="text-sm text-[var(--text-light)]">{t('Today')}</p><p className="text-2xl font-bold">{visits.today.visitors}</p></div>
              <div><p className="text-sm text-[var(--text-light)]">{t('Last 7 days')}</p><p className="text-2xl font-bold">{visits.last7}</p></div>
              <div><p className="text-sm text-[var(--text-light)]">{t('Last 30 days')}</p><p className="text-2xl font-bold">{visits.last30}</p></div>
              <div><p className="text-sm text-[var(--text-light)]">{t('All time')}</p><p className="text-2xl font-bold">{visits.totalVisitors}</p></div>
            </div>
            <BarChart items={visits.byDay.map((d) => ({ label: d.date, value: d.visitors }))} />
            <div className="flex justify-between mt-2 text-xs text-[var(--text-light)]">
              <span>{visits.byDay[0]?.date}</span>
              <span>{t('Page views today')}: {visits.today.views} · {t('Total page views')}: {visits.totalViews}</span>
              <span>{visits.byDay[visits.byDay.length - 1]?.date}</span>
            </div>
          </Card>
        )}

        <div className="p-6 bg-white shadow-md rounded-xl">
          <h2 className="mb-4 text-xl font-bold">{t("Recent Activity")}</h2>
          <div className="flex flex-wrap gap-3 mb-4">
            {data && (
              <button onClick={() => goTo('orders')} className="px-3 py-1 text-sm text-yellow-800 bg-yellow-100 rounded-full">
                {t('Pending orders')}: {data.pendingOrders}
              </button>
            )}
            <button onClick={() => goTo('messages')} className="px-3 py-1 text-sm text-blue-800 bg-blue-100 rounded-full">
              {t('Unread messages')}: {unread}
            </button>
          </div>
          <ul className="divide-y">
            {recent.map((a) => (
              <li key={a.id} className="flex flex-wrap justify-between gap-2 py-2 text-sm">
                <span><b>{ACTION_LABELS[a.action] ? t(ACTION_LABELS[a.action]) : a.action}</b> · {a.userEmail} · {a.details}</span>
                <span className="text-[var(--text-light)]">{formatDateTime(a.createdAt, lang)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
  )
}

export default AdminDashboard;