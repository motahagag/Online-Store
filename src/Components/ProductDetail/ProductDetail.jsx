import React, { useState } from 'react';
import { ArrowLeftIcon } from '@heroicons/react/24/solid';
import { useI18n } from '../../i18n/useI18n';
import { useCart } from '../../context/useCart';
import { auth } from '../../api/client';
import ProductReviews from './ProductReviews';

const ProductDetail = ({ product = null, onClose = () => {} }) => {
  const { t, formatPrice } = useI18n();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || null);
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || null);
  const [quantity, setQuantity] = useState(1);

  if (!product) return null; // صفحة /ProductDetail من غير منتج

  const handleAdd = () => {
    if (!auth.requireLogin()) return;
    for (let i = 0; i < quantity; i++) addToCart(product);
    onClose();
  };


  return (
    <section className="py-2 sm:py-4">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <button
          onClick={onClose}
          className="sticky top-0 z-10 flex items-center gap-2 w-full py-2 mb-4 text-[var(--primary-color)] bg-white hover:underline"
        >
        <ArrowLeftIcon className="w-5 h-5" />
          {t("Back")}
        </button>

        <div className="grid grid-cols-1 gap-6 lg:gap-8 lg:grid-cols-2">
            
          <div className="bg-white rounded-xl overflow-hidden border border-[var(--border-color)]">
            <img src={product.image} alt={product.name} className="object-contain w-full h-56 sm:h-72 lg:h-[380px] bg-gray-50"/>
          </div>

          <div>
            <span className="text-sm text-[var(--primary-color)] font-medium">{t(product.category)}</span>
            <h1 className="text-2xl sm:text-2xl lg:text-3xl font-bold text-[var(--text-primary)] mt-1 mb-2">{product.name}</h1>
            <div className="text-2xl font-bold text-[var(--primary-color)] mb-3">{formatPrice(product.price)}</div>
            <p className="text-[var(--text-secondary)] mb-4 leading-relaxed">{product.description}</p>

            <div className="space-y-4">
              <div>
                <label className="block mb-2 text-sm font-semibold">{t("Size")}</label>
                <div className="flex flex-wrap gap-2">
                  {(product.sizes || []).map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border rounded-lg transition-colors ${selectedSize === size ? 'border-[var(--primary-color)] bg-[var(--secondary-color)] text-[var(--primary-color)]' : 'border-[var(--border-color)] hover:border-[var(--primary-color)]'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm font-semibold">{t("Color")}</label>
                <div className="flex flex-wrap gap-2">
                  {(product.colors || []).map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 border rounded-lg transition-colors ${selectedColor === color ? 'border-[var(--primary-color)] bg-[var(--secondary-color)] text-[var(--primary-color)]' : 'border-[var(--border-color)] hover:border-[var(--primary-color)]'}`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm font-semibold">{t("Quantity")}</label>
                <div className="flex items-center gap-3">
                  <button onClick={() => setQuantity(Math.max(1, quantity-1))} className="flex items-center justify-center w-10 h-10 border rounded-lg">-</button>
                  <span className="w-12 text-xl font-semibold text-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity+1)} className="flex items-center justify-center w-10 h-10 border rounded-lg">+</button>
                </div>
              </div>

              <button type="button" onClick={handleAdd} className="w-full py-3 text-white bg-blue-600 rounded-lg">{t('addToCart')}</button>
            </div>
          </div>
        </div>

        {Number.isInteger(product.id) && <ProductReviews productId={product.id} />}
      </div>
    </section>
  );
};

export default ProductDetail;
