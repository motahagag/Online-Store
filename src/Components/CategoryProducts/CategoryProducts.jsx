import React, { useState } from 'react';
import { HeartIcon, InformationCircleIcon, ShoppingCartIcon } from '@heroicons/react/24/solid';
import ProductDetail from '../ProductDetail/ProductDetail';
import { useCart } from '../../context/useCart';
import { useProducts } from '../../hooks/useProducts';
import { useI18n } from '../../i18n/useI18n';
import { useFavorites } from '../../context/useFavorites';

const CategoryProducts = ({ selectedCategory }) => {
  const { t, formatPrice } = useI18n();
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const staticProducts = [
    { id: 1, name: 'Classic White Sneakers', price: 89.99, category: 'Men', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400', sizes: ['S','M','L'], colors: ['White','Black'], description: 'High-quality sneakers made for everyday comfort.' },
    { id: 2, name: 'Leather Crossbody Bag', price: 129.99, category: 'Women', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400', sizes: ['One Size'], colors: ['Brown','Black'], description: 'Stylish leather bag with adjustable strap.' },
    { id: 3, name: 'Wireless Headphones', price: 199.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', sizes: ['One Size'], colors: ['Black','White'], description: 'High-quality wireless headphones with noise cancellation.' },
    { id: 4, name: 'Casual Denim Jacket', price: 79.99, category: 'Men', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', sizes: ['S','M','L','XL'], colors: ['Blue','Light Blue'], description: 'Classic denim jacket with modern fit.' },
    { id: 5, name: 'Smart Watch', price: 249.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', sizes: ['One Size'], colors: ['Black','Silver','Rose Gold'], description: 'Advanced smartwatch with fitness tracking.' },
    { id: 6, name: 'Summer Sunglasses', price: 59.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400', sizes: ['One Size'], colors: ['Black','Tortoise'], description: 'UV protection sunglasses with polarized lenses.' },
    { id: 7, name: 'Canvas Backpack', price: 69.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', sizes: ['One Size'], colors: ['Brown','Black'], description: 'Durable canvas backpack with multiple compartments.' },
    { id: 8, name: 'Running Shoes', price: 119.99, category: 'Men', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', sizes: ['7','8','9','10','11'], colors: ['Red','Blue','Black'], description: 'Comfortable running shoes for daily workouts.' }
  ];
  const { products: apiProducts } = useProducts({});
  const products = apiProducts ?? staticProducts;

  const [selectedProduct, setSelectedProduct] = useState(null);


  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <section className="py-8 px-4 bg-[var(--bg-light)]" data-name="category-products">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">
            {selectedCategory === 'All' ? 'All Products' : selectedCategory}
          </h2>
          <p className="text-[var(--text-light)]">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => {
            const isFav = isFavorite(product);
            return (
              <div key={product.id} className="overflow-hidden transition bg-white shadow-md rounded-xl hover:shadow-xl">
                <div className="h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="object-cover w-full h-full transition duration-300 cursor-pointer hover:scale-110"
                    onClick={() => setSelectedProduct(product)}
                  />
                </div>

                <div className="flex flex-col gap-3 p-4">
                  <h3 className="text-lg font-semibold">{product.name}</h3>
                  <p className="text-[var(--primary-color)] text-xl font-bold">{formatPrice(product.price)}</p>

                  <div className="flex items-center gap-3 mt-3">
                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 px-4 py-2 text-white transition bg-blue-600 rounded-lg hover:bg-blue-700"
                    >
                      <ShoppingCartIcon className="inline w-5 h-5 me-1" />
                      {t('addToCart')}
                    </button>

                    <button
                      onClick={() => toggleFavorite(product)}
                      className={`flex items-center justify-center w-12 h-12 rounded-full transition ${isFav ? 'bg-pink-100' : 'bg-gray-100 hover:bg-pink-50'}`}
                    >
                      <HeartIcon className={`w-6 h-6 ${isFav ? 'text-pink-600' : 'text-gray-400'}`} />
                    </button>
                  </div>

                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="flex items-center justify-center w-full gap-2 py-2 mt-2 text-white bg-green-600 rounded-lg hover:bg-blue-700"
                  >
                    <InformationCircleIcon className="w-6 h-6 text-white" />
                    {t('viewDetails')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* مودال تفاصيل المنتج */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-7xl max-h-[92dvh] overflow-y-auto bg-white rounded-xl"
          >
            <ProductDetail
              product={selectedProduct}
              onClose={() => setSelectedProduct(null)}
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default CategoryProducts;
