import { useState } from 'react';
import { api, downloadExport } from '../../api/client';
import { useI18n } from '../../i18n/useI18n';
import { formatDateTime } from '../../utils/date';
import { ErrorNote, Table, Td } from './adminUi';
import { useLoad } from './useLoad';

const AdminSubscribers = () => {
  const { t, lang } = useI18n();
  const { data, error, loading, setData } = useLoad(api.subscribers);
  const [actionError, setActionError] = useState('');

  const remove = async (s) => {
    if (!window.confirm(t('Remove this subscriber?'))) return;
    try {
      await api.deleteSubscriber(s.id);
      setData((list) => list.filter((x) => x.id !== s.id));
    } catch (err) {
      setActionError(err.message);
    }
  };

  const exportCsv = async () => {
    try {
      await downloadExport('subscribers');
    } catch (err) {
      setActionError(err.message);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
        <h1 className="text-3xl font-bold">{t('Newsletter Subscribers')}</h1>
        <button onClick={exportCsv} className="btn-secondary">{t('Export')} (Excel)</button>
      </div>
      {data && <p className="mb-6 text-[var(--text-light)]">{t('Total')}: {data.length}</p>}
      <ErrorNote message={error || actionError} />
      {loading && <p className="text-gray-500">{t('Loading...')}</p>}
      {data && data.length === 0 && <p className="text-gray-500">{t('No subscribers yet.')}</p>}
      {data && data.length > 0 && (
        <Table head={[t('Email'), t('Name'), t('Subscribed on'), t('Actions')]}>
          {data.map((s) => (
            <tr key={s.id}>
              <Td className="font-medium">{s.email}</Td>
              <Td>{s.userName || <span className="text-gray-400">{t('Not registered')}</span>}</Td>
              <Td className="whitespace-nowrap">{formatDateTime(s.createdAt, lang)}</Td>
              <Td><button onClick={() => remove(s)} className="text-red-600 hover:underline">{t('Delete')}</button></Td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
};

export default AdminSubscribers;
