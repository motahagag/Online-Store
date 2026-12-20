import { useState } from 'react';
import { api, downloadExport } from '../../api/client';
import { useI18n } from '../../i18n/useI18n';
import { BarChart, Card, ErrorNote, Stat, Table, Td } from './adminUi';
import { useLoad } from './useLoad';

const SalesReport = () => {
  const { t, formatPrice } = useI18n();
  const [days, setDays] = useState(30);
  const { data, error, loading } = useLoad(() => api.salesReport(days), days);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <label htmlFor="days" className="text-sm font-medium">{t('Period')}</label>
        <select id="days" value={days} onChange={(e) => setDays(Number(e.target.value))} className="px-3 py-2 border rounded-lg">
          <option value={7}>{t('Last 7 days')}</option>
          <option value={30}>{t('Last 30 days')}</option>
          <option value={90}>{t('Last 90 days')}</option>
        </select>
      </div>
      <ErrorNote message={error} />
      {loading && <p className="text-gray-500">{t('Loading...')}</p>}
      {data && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Stat label={t('Revenue')} value={formatPrice(data.totalRevenue)} />
            <Stat label={t('Orders')} value={data.totalOrders} />
            <Stat label={t('Average order')} value={formatPrice(data.averageOrder)} />
          </div>
          <Card title={t('Revenue per day')}>
            <BarChart items={data.byDay.map((d) => ({ label: d.date, value: d.revenue }))} format={formatPrice} />
            <div className="flex justify-between mt-2 text-xs text-[var(--text-light)]">
              <span>{data.byDay[0]?.date}</span>
              <span>{data.byDay[data.byDay.length - 1]?.date}</span>
            </div>
          </Card>
          <Card title={t('Top selling products')}>
            {data.topProducts.length === 0 ? (
              <p className="text-gray-500">{t('No sales in this period.')}</p>
            ) : (
              <Table head={[t('Product'), t('Quantity'), t('Revenue')]}>
                {data.topProducts.map((p) => (
                  <tr key={p.name}><Td className="font-medium">{p.name}</Td><Td>{p.quantity}</Td><Td>{formatPrice(p.revenue)}</Td></tr>
                ))}
              </Table>
            )}
          </Card>
          <Card title={t('Orders by status')}>
            <div className="flex flex-wrap gap-3">
              {data.byStatus.map((s) => (
                <span key={s.status} className="px-3 py-1 text-sm bg-gray-100 rounded-full">{t(s.status)}: <b>{s.count}</b></span>
              ))}
            </div>
          </Card>
        </>
      )}
    </div>
  );
};

const InventoryReport = () => {
  const { t, formatPrice } = useI18n();
  const { data, error, loading } = useLoad(() => api.inventoryReport(5));
  const rows = (list) =>
    list.map((p) => (
      <tr key={p.id}><Td className="font-medium">{p.name}</Td><Td>{p.category}</Td><Td>{p.stock}</Td><Td>{formatPrice(p.price)}</Td></tr>
    ));
  const head = [t('Product'), t('Category'), t('Stock'), t('Price')];
  return (
    <div className="space-y-6">
      <ErrorNote message={error} />
      {loading && <p className="text-gray-500">{t('Loading...')}</p>}
      {data && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Stat label={t('Products')} value={data.totalProducts} />
            <Stat label={t('Out of stock')} value={data.outOfStock.length} />
            <Stat label={t('Stock value')} value={formatPrice(data.stockValue)} />
          </div>
          <Card title={t('Out of stock')}>
            {data.outOfStock.length === 0 ? <p className="text-gray-500">{t('Nothing here.')}</p> : <Table head={head}>{rows(data.outOfStock)}</Table>}
          </Card>
          <Card title={`${t('Low stock')} (≤ ${data.threshold})`}>
            {data.lowStock.length === 0 ? <p className="text-gray-500">{t('Nothing here.')}</p> : <Table head={head}>{rows(data.lowStock)}</Table>}
          </Card>
        </>
      )}
    </div>
  );
};

const CustomersReport = () => {
  const { t, formatPrice } = useI18n();
  const { data, error, loading } = useLoad(api.customersReport);
  return (
    <div className="space-y-6">
      <ErrorNote message={error} />
      {loading && <p className="text-gray-500">{t('Loading...')}</p>}
      {data && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Stat label={t('Customers')} value={data.totalCustomers} />
            <Stat label={t('Customers who ordered')} value={data.withOrders} />
          </div>
          <Card title={t('New customers per month')}>
            {data.newByMonth.length === 0 ? <p className="text-gray-500">{t('Nothing here.')}</p> : (
              <>
                <BarChart items={data.newByMonth.map((m) => ({ label: m.month, value: m.count }))} />
                <div className="flex justify-between mt-2 text-xs text-[var(--text-light)]">
                  <span>{data.newByMonth[0].month}</span>
                  <span>{data.newByMonth[data.newByMonth.length - 1].month}</span>
                </div>
              </>
            )}
          </Card>
          <Card title={t('Top buyers')}>
            {data.topBuyers.length === 0 ? <p className="text-gray-500">{t('Nothing here.')}</p> : (
              <Table head={[t('Customer'), t('Email'), t('Orders'), t('Total spent')]}>
                {data.topBuyers.map((b) => (
                  <tr key={b.email}><Td className="font-medium">{b.name}</Td><Td>{b.email}</Td><Td>{b.orders}</Td><Td>{formatPrice(b.spent)}</Td></tr>
                ))}
              </Table>
            )}
          </Card>
        </>
      )}
    </div>
  );
};

const AdminReports = () => {
  const { t } = useI18n();
  const [tab, setTab] = useState('sales');
  const [error, setError] = useState('');

  const exportCsv = async (kind) => {
    setError('');
    try {
      await downloadExport(kind);
    } catch (err) {
      setError(err.message);
    }
  };

  const tabs = [['sales', 'Sales'], ['inventory', 'Inventory'], ['customers', 'Customers']];
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">{t('Reports')}</h1>
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`px-4 py-2 rounded-lg font-medium ${tab === id ? 'bg-[var(--primary-color)] text-white' : 'bg-white hover:bg-gray-100'}`}
          >
            {t(label)}
          </button>
        ))}
        <span className="flex-1" />
        {[['orders', 'Orders'], ['customers', 'Customers'], ['products', 'Products']].map(([k, label]) => (
          <button key={k} onClick={() => exportCsv(k)} className="btn-secondary">
            {t('Export')} {t(label)} (Excel)
          </button>
        ))}
      </div>
      <ErrorNote message={error} />
      {tab === 'sales' && <SalesReport />}
      {tab === 'inventory' && <InventoryReport />}
      {tab === 'customers' && <CustomersReport />}
    </div>
  );
};

export default AdminReports;
