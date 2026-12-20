import { api } from '../../api/client';
import { useI18n } from '../../i18n/useI18n';
import { formatDateTime } from '../../utils/date';
import { Card, ErrorNote, Table, Td } from './adminUi';
import { useLoad } from './useLoad';

const AdminShoppers = () => {
  const { t, lang, formatPrice } = useI18n();
  const { data, error, loading } = useLoad(api.shopperActivity);
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{t('Favorites & Carts')}</h1>
      <ErrorNote message={error} />
      {loading && <p className="text-gray-500">{t('Loading...')}</p>}
      {data && (
        <>
          <Card title={t('Most favorited products')}>
            {data.topFavorites.length === 0 ? <p className="text-gray-500">{t('Nothing here.')}</p> : (
              <Table head={[t('Product'), t('Times favorited')]}>
                {data.topFavorites.map((f) => (
                  <tr key={f.name}><Td className="font-medium">{f.name}</Td><Td>{f.count}</Td></tr>
                ))}
              </Table>
            )}
          </Card>
          <Card title={t('Current carts')}>
            {data.carts.length === 0 ? <p className="text-gray-500">{t('Nothing here.')}</p> : (
              <Table head={[t('Customer'), t('Items'), t('Total'), t('Last update')]}>
                {data.carts.map((c) => (
                  <tr key={c.email}>
                    <Td>
                      <p className="font-medium">{c.user}</p>
                      <p className="text-xs text-[var(--text-light)]">{c.email}</p>
                    </Td>
                    <Td>
                      {c.items.map((i) => (
                        <p key={i.name}>{i.name} × {i.quantity}</p>
                      ))}
                    </Td>
                    <Td>{formatPrice(c.total)}</Td>
                    <Td className="whitespace-nowrap">{formatDateTime(c.updatedAt, lang)}</Td>
                  </tr>
                ))}
              </Table>
            )}
          </Card>
          <Card title={t('Favorites per customer')}>
            {data.favoritesByUser.length === 0 ? <p className="text-gray-500">{t('Nothing here.')}</p> : (
              <Table head={[t('Customer'), t('Favorites')]}>
                {data.favoritesByUser.map((f) => (
                  <tr key={f.email}>
                    <Td>
                      <p className="font-medium">{f.user}</p>
                      <p className="text-xs text-[var(--text-light)]">{f.email}</p>
                    </Td>
                    <Td>{f.items.join('، ')}</Td>
                  </tr>
                ))}
              </Table>
            )}
          </Card>
        </>
      )}
    </div>
  );
};

export default AdminShoppers;
