import { useEffect, useState } from 'react';
import { api } from '../../api/client';
import { useI18n } from '../../i18n/useI18n';
import { Card, ErrorNote } from './adminUi';

const AdminSettings = () => {
  const { t } = useI18n();
  const [fee, setFee] = useState('');
  const [taxPercent, setTaxPercent] = useState('');
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.settings()
      .then((s) => {
        setFee(String(s.shippingFee));
        setTaxPercent(String(Math.round(s.taxRate * 10000) / 100));
      })
      .catch((err) => setError(err.message));
  }, []);

  const save = async (e) => {
    e.preventDefault();
    setError('');
    setSaved(false);
    const shippingFee = Number(fee);
    const taxRate = Number(taxPercent) / 100;
    if (!(shippingFee >= 0) || !(taxRate >= 0 && taxRate <= 1)) {
      setError(t('Enter valid numbers.'));
      return;
    }
    try {
      await api.updateSettings({ shippingFee, taxRate });
      setSaved(true);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-xl">
      <h1 className="mb-8 text-3xl font-bold">{t('Store Settings')}</h1>
      <ErrorNote message={error} />
      {saved && <p role="status" className="p-3 mb-4 text-sm text-green-800 bg-green-100 rounded-lg">{t('Saved.')}</p>}
      <Card>
        <form onSubmit={save} className="space-y-4">
          <div>
            <label htmlFor="fee" className="block mb-2 text-sm font-medium">{t('Shipping fee')}</label>
            <input id="fee" type="number" min="0" step="0.01" value={fee} onChange={(e) => setFee(e.target.value)} className="w-full px-4 py-2 border rounded-lg" required />
          </div>
          <div>
            <label htmlFor="tax" className="block mb-2 text-sm font-medium">{t('Tax rate (%)')}</label>
            <input id="tax" type="number" min="0" max="100" step="0.01" value={taxPercent} onChange={(e) => setTaxPercent(e.target.value)} className="w-full px-4 py-2 border rounded-lg" required />
          </div>
          <button type="submit" className="btn-primary">{t('Save')}</button>
        </form>
      </Card>
    </div>
  );
};

export default AdminSettings;
