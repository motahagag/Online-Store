import { api } from '../../api/client';
import { useI18n } from '../../i18n/useI18n';
import { formatDateTime } from '../../utils/date';
import { ErrorNote, Stars, Table, Td } from './adminUi';
import { useLoad } from './useLoad';
import { useState } from 'react';

const AdminReviews = () => {
  const { t, lang } = useI18n();
  const { data, error, loading, setData } = useLoad(api.allReviews);
  const [actionError, setActionError] = useState('');

  const remove = async (id) => {
    if (!window.confirm(t('Delete this comment?'))) return;
    try {
      await api.deleteReview(id);
      setData((list) => list.filter((r) => r.id !== id));
    } catch (err) {
      setActionError(err.message);
    }
  };

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">{t('Product Reviews')}</h1>
      <ErrorNote message={error || actionError} />
      {loading && <p className="text-gray-500">{t('Loading...')}</p>}
      {data && data.length === 0 && <p className="text-gray-500">{t('No reviews yet.')}</p>}
      {data && data.length > 0 && (
        <Table head={[t('Product'), t('Customer'), t('Rating'), t('Comment'), t('Date'), t('Actions')]}>
          {data.map((r) => (
            <tr key={r.id}>
              <Td className="font-medium">{r.productId === 0 ? t('Store (general)') : r.productName}</Td>
              <Td>{r.userName}</Td>
              <Td><Stars value={r.rating} /></Td>
              <Td className="max-w-xs break-words">{r.comment}</Td>
              <Td>{formatDateTime(r.createdAt, lang)}</Td>
              <Td>
                <button onClick={() => remove(r.id)} className="text-red-600 hover:underline">{t('Delete')}</button>
              </Td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
};

export default AdminReviews;
