import { useEffect, useState } from 'react';
import { api, auth } from '../../api/client';
import { useI18n } from '../../i18n/useI18n';
import { formatDateTime } from '../../utils/date';

const ProductReviews = ({ productId }) => {
  const { t, lang } = useI18n();
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let off = false;
    api.productReviews(productId)
      .then((list) => !off && setReviews(list))
      .catch(() => {});
    return () => {
      off = true;
    };
  }, [productId]);

  const submit = async (e) => {
    e.preventDefault();
    if (!auth.requireLogin()) return;
    setError('');
    setBusy(true);
    try {
      await api.addReview(productId, { rating, comment });
      setReviews(await api.productReviews(productId));
      setComment('');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const average = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null;

  return (
    <section className="mt-10" aria-labelledby="reviews-title">
      <h2 id="reviews-title" className="mb-2 text-2xl font-bold">{t('Customer Reviews')}</h2>
      {average && <p className="mb-6 text-[var(--text-light)]">★ {average} / 5 ({reviews.length})</p>}

      <form onSubmit={submit} className="p-6 mb-8 bg-white border rounded-xl border-[var(--border-color)]">
        <label htmlFor="rating" className="block mb-2 text-sm font-semibold">{t('Your rating')}</label>
        <select id="rating" value={rating} onChange={(e) => setRating(Number(e.target.value))} className="px-3 py-2 mb-4 border rounded-lg">
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>{'★'.repeat(n)}</option>
          ))}
        </select>
        <label htmlFor="comment" className="block mb-2 text-sm font-semibold">{t('Your comment')}</label>
        <textarea id="comment" value={comment} onChange={(e) => setComment(e.target.value)} required minLength={2} maxLength={1000} rows={3} className="w-full px-4 py-2 mb-4 border rounded-lg" />
        {error && <p role="alert" className="mb-3 text-sm text-red-700">{error}</p>}
        <button type="submit" disabled={busy} className="btn-primary">
          {auth.isLoggedIn() ? t('Submit review') : t('Sign in to review')}
        </button>
      </form>

      {reviews.length === 0 ? (
        <p className="text-gray-500">{t('No reviews yet.')}</p>
      ) : (
        <ul className="space-y-4">
          {reviews.map((r) => (
            <li key={r.id} className="p-4 bg-white border rounded-xl border-[var(--border-color)]">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold">{r.userName}</span>
                <span className="text-yellow-500" aria-label={`${r.rating}/5`}>{'★'.repeat(r.rating)}</span>
              </div>
              <p className="break-words">{r.comment}</p>
              <p className="mt-1 text-xs text-[var(--text-light)]">{formatDateTime(r.createdAt, lang)}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default ProductReviews;
