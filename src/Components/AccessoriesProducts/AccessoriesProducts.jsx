import React from "react";
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { HeartIcon,ChevronRightIcon, ChevronLeftIcon } from '@heroicons/react/24/solid';
import { useCart } from '../../context/useCart';
import { useProducts } from '../../hooks/useProducts';
import { useI18n } from '../../i18n/useI18n';
import { useFavorites } from '../../context/useFavorites';

// مكوّن لأي أيقونة من Google Material Symbols
const MaterialIcon = ({ name, className }) => (
  <span className={`material-symbols-outlined ${className}`}>
    {name}
  </span>
);

const AccessoriesProducts = ({ selectedSubcategory }) => {
  const { t, formatPrice } = useI18n();
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const staticProducts = [
    {id:1, name: 'Summer Sunglasses', price: 59.99, subcategory: 'Sunglasses', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400' },
    {id:2, name: 'Canvas Backpack', price: 69.99, subcategory: 'Bags', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400' },
    {id:3, name: 'Leather Watch', price: 149.99, subcategory: 'Watches', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400' },
    {id:4, name: 'Gold Necklace', price: 79.99, subcategory: 'Jewelry', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400' },
    {id:5, name: 'Designer Handbag', price: 199.99, subcategory: 'Bags', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400' },
    {id:6, name: 'Aviator Sunglasses', price: 89.99, subcategory: 'Sunglasses', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400' },
    {id:7, name: 'Silver Bracelet', price: 49.99, subcategory: 'Jewelry', image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400' },
    {id:8, name: 'Smart Watch', price: 249.99, subcategory: 'Watches', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' }
  ];
  const { products: apiProducts } = useProducts({ category: 'Accessories' });
  const allProducts = apiProducts ?? staticProducts;

  const filteredProducts = selectedSubcategory === 'All' 
    ? allProducts 
    : allProducts.filter(p => p.subcategory === selectedSubcategory);


  // الأسهم للـ Slider
  const NextArrow = ({ onClick }) => (
    <div
      className="absolute right-0 z-20 p-2 -translate-y-1/2 bg-white rounded-full cursor-pointer top-1/2"
      onClick={onClick}
    >
      <MaterialIcon name="chevron_right" className="w-6 h-6 text-black" />
    </div>
  );

  const PrevArrow = ({ onClick }) => (
    <div
      className="absolute left-0 z-20 p-2 -translate-y-1/2 bg-white rounded-full cursor-pointer top-1/2"
      onClick={onClick}
    >
      <MaterialIcon name="chevron_left" className="w-6 h-6 text-black" />
    </div>
  );

  const settings = {
    dots: true,
    infinite: true,
    arrows: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="px-4 py-16" data-name="accessories-products">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">
            {selectedSubcategory === 'All' ? 'All Products' : selectedSubcategory}
          </h2>
          <p className="text-[var(--text-light)]">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>
        </div>
        
        <Slider {...settings}>
          {filteredProducts.map((product, index) => {
            const isFav = isFavorite(product);
            return (
              <div key={index} className='px-2'>
                <div className="overflow-hidden transition bg-white shadow-md rounded-xl hover:shadow-xl">
                  <div className="h-64 overflow-hidden">
                    <img src={product.image} alt={product.name} className="object-cover w-full h-full transition duration-300 hover:scale-110" />
                  </div>
                  <div className="px-4">
                    <p className="text-xs text-[var(--text-light)] mb-1">{product.subcategory}</p>
                    <h3 className="mb-2 text-lg font-semibold">{product.name}</h3>
                    <p className="text-[var(--primary-color)] text-xl font-bold mb-4">{formatPrice(product.price)}</p>
                  <div className='flex items-center justify-between mt-5'>
                                                      <button onClick={() => addToCart(product)} className="w-full btn-primary px-7 py-3 font-semibold text-white transition-all bg-blue-600 rounded-lg hover:bg-blue-700 hover:opacity-90 transition-all;">{t('addToCart')}</button>
                                                         <button
                                                          onClick={() => toggleFavorite(product)}
                                                          className={` flex items-center justify-center ms-5 w-20 h-20 rounded-full transition ${
                                                            isFav ? 'bg-pink-100' : 'bg-gray-100 hover:bg-pink-50'
                                                          }`}
                                                        >
                                                         <HeartIcon className={`w-8 h-8 items-center justify-center bg-pink-100 rounded-full ${isFav ? 'text-pink-600' : 'text-gray-400'}`} />
                                                        </button>
                                                      </div>
                  </div>
                </div>
              </div>
            )
          })}
        </Slider>
      </div>
    </section>
  );
};

export default AccessoriesProducts;
