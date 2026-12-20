import React from 'react'
import Icon from '../../Components/Icon/Icon';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/useI18n';
import { useCart } from '../../context/useCart';
import { useFavorites } from '../../context/useFavorites';

const EmptyFavorites = () => {
  const { t } = useI18n();
  return (
    <div className="py-16 text-center">
      <div className="flex items-center justify-center w-24 h-24 mx-auto mb-6 bg-pink-100 rounded-full">
        <Icon name="heart" className="w-10 h-10 text-pink-600" />
      </div>
      <h2 className="mb-4 text-2xl font-bold">{t('favEmptyTitle')}</h2>
      <p className="text-[var(--text-light)] text-lg mb-8">{t('favEmptyText')}</p>
      <Link to="/shop" className="inline-block btn-primary">
        {t('browseProducts')}
      </Link>
    </div>
  );
}

const FavoritesList = () => {
  const { t, formatPrice } = useI18n();
  const { addToCart } = useCart();
  const { favorites, removeFavorite, clearFavorites } = useFavorites();

  return (
    <section className="px-4 py-16" data-name="favorites-list">
      <div className="mx-auto max-w-7xl">
        {favorites.length === 0 ? (
          <EmptyFavorites />
        ) : (
          <>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold">{favorites.length} {favorites.length === 1 ? t('item') : t('items')}</h2>
              <button
                onClick={clearFavorites}
                className="font-medium text-red-600 hover:text-red-700"
              >
                {t('clearAll')}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {favorites.map((product) => (
                <div key={`${product.id}-${product.name}`} className="relative overflow-hidden transition bg-white shadow-md rounded-xl hover:shadow-xl">
                  <button
                    onClick={() => removeFavorite(product)}
                    aria-label={t('remove')}
                    className="absolute z-10 flex items-center justify-center w-10 h-10 text-lg text-red-600 transition bg-white rounded-full shadow-md top-3 right-3 hover:bg-red-50"
                  >
                    ✕
                  </button>
                  <div className="h-64 overflow-hidden">
                    <img src={product.image} alt={product.name} className="object-cover w-full h-full transition duration-300 hover:scale-110" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-[var(--text-light)] mb-1">{t(product.category)}</p>
                    <h3 className="mb-2 text-lg font-semibold">{product.name}</h3>
                    <p className="text-[var(--primary-color)] text-xl font-bold mb-4">{formatPrice(product.price)}</p>
                    <button className="w-full btn-primary" onClick={() => addToCart(product)}>{t('addToCart')}</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default FavoritesList;
