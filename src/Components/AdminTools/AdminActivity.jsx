import { api } from '../../api/client';
import { useI18n } from '../../i18n/useI18n';
import { formatDateTime } from '../../utils/date';
import { ACTION_LABELS } from './actionLabels';
import { ErrorNote, Table, Td } from './adminUi';
import { useLoad } from './useLoad';


const AdminActivity = () => {
  const { t, lang } = useI18n();
  const { data, error, loading, reload } = useLoad(() => api.activity(300));

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">{t('Activity Log')}</h1>
        <button onClick={reload} className="btn-secondary">{t('Refresh')}</button>
      </div>
      <ErrorNote message={error} />
      {loading && <p className="text-gray-500">{t('Loading...')}</p>}
      {data && data.length === 0 && <p className="text-gray-500">{t('No activity yet.')}</p>}
      {data && data.length > 0 && (
        <Table head={[t('Date'), t('Action'), t('User'), t('Details')]}>
          {data.map((a) => (
            <tr key={a.id}>
              <Td className="whitespace-nowrap">{formatDateTime(a.createdAt, lang)}</Td>
              <Td className={a.action === 'auth.failed' ? 'font-medium text-red-600' : 'font-medium'}>
                {ACTION_LABELS[a.action] ? t(ACTION_LABELS[a.action]) : a.action}
              </Td>
              <Td>{a.userEmail}</Td>
              <Td className="break-words">{a.details}</Td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
};

export default AdminActivity;
