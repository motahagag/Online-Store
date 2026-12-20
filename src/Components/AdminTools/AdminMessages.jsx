import { useState } from 'react';
import { api } from '../../api/client';
import { useI18n } from '../../i18n/useI18n';
import { formatDateTime } from '../../utils/date';
import { Card, ErrorNote } from './adminUi';
import { useLoad } from './useLoad';

const AdminMessages = () => {
  const { t, lang } = useI18n();
  const { data, error, loading, setData } = useLoad(api.messages);
  const [actionError, setActionError] = useState('');

  const toggleRead = async (m) => {
    try {
      const updated = await api.markMessage(m.id, !m.isRead);
      setData((list) => list.map((x) => (x.id === m.id ? updated : x)));
    } catch (err) {
      setActionError(err.message);
    }
  };

  const remove = async (id) => {
    if (!window.confirm(t('Delete this message?'))) return;
    try {
      await api.deleteMessage(id);
      setData((list) => list.filter((x) => x.id !== id));
    } catch (err) {
      setActionError(err.message);
    }
  };

  const unread = data ? data.filter((m) => !m.isRead).length : 0;

  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold">{t('Contact Messages')}</h1>
      {data && <p className="mb-6 text-[var(--text-light)]">{t('Unread')}: {unread}</p>}
      <ErrorNote message={error || actionError} />
      {loading && <p className="text-gray-500">{t('Loading...')}</p>}
      {data && data.length === 0 && <p className="text-gray-500">{t('No messages yet.')}</p>}
      <div className="space-y-4">
        {data?.map((m) => (
          <Card key={m.id} className={m.isRead ? '' : 'border-s-4 border-[var(--primary-color)]'}>
            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
              <div>
                <p className="font-semibold">{m.subject || t('(No subject)')}</p>
                <p className="text-sm text-[var(--text-light)]">
                  {m.name} · <a className="underline" href={`mailto:${encodeURIComponent(m.email)}`}>{m.email}</a>
                </p>
              </div>
              <span className="text-xs text-[var(--text-light)]">{formatDateTime(m.createdAt, lang)}</span>
            </div>
            <p className="mb-4 whitespace-pre-wrap break-words">{m.message}</p>
            <div className="flex gap-4 text-sm">
              <button onClick={() => toggleRead(m)} className="text-[var(--primary-color)] hover:underline">
                {m.isRead ? t('Mark as unread') : t('Mark as read')}
              </button>
              <button onClick={() => remove(m.id)} className="text-red-600 hover:underline">{t('Delete')}</button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AdminMessages;
