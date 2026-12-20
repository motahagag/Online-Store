import React from "react";
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { HeartIcon,ChevronRightIcon, ChevronLeftIcon } from '@heroicons/react/24/solid';
import { useCart } from '../../context/useCart';
import { useProducts } from '../../hooks/useProducts';
import { useI18n } from '../../i18n/useI18n';
import { useFavorites } from '../../context/useFavorites';

const ElectronicsProducts = ({ selectedSubcategory }) => {
  const { t, formatPrice } = useI18n();
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
    const staticProducts = [
      {id:1, name: 'Wireless Headphones', price: 199.99, subcategory: 'Audio', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400' },
      {id:2, name: 'Smart Watch', price: 249.99, subcategory: 'Smart Home', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' },
      {id:3, name: 'Bluetooth Speaker', price: 79.99, subcategory: 'Audio', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400' },
      {id:4, name: 'Latest Smartphone', price: 899.99, subcategory: 'Smartphones', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400' },
      {id:5, name: 'Gaming Laptop', price: 1499.99, subcategory: 'Laptops', image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400' },
      {id:6, name: 'Noise Cancelling Earbuds', price: 149.99, subcategory: 'Audio', image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400' },
      {id:7, name: 'Smart Home Hub', price: 129.99, subcategory: 'Smart Home', image: 'https://i.postimg.cc/mkr09vbX/photo-1754487436530-11d3140ec634.avif' },
      {id:8, name: 'Ultrabook Pro', price: 1299.99, subcategory: 'Laptops', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400' }
    ];
  const { products: apiProducts } = useProducts({ category: 'Electronics' });
  const allProducts = apiProducts ?? staticProducts;
    const filteredProducts = selectedSubcategory === 'All' ? allProducts : allProducts.filter(p => p.subcategory === selectedSubcategory);

             const NextArrow = ({ onClick }) => (
      <div
        className="absolute right-0 z-20 p-2 text-black -translate-y-1/2 bg-white rounded-full cursor-pointer top-1/2"
        onClick={onClick}
      >
        <ChevronRightIcon className="w-6 h-6 text-black" />
      </div>
    );
    
    const PrevArrow = ({ onClick }) => (
      <div
        className="absolute left-0 z-20 p-2 text-black -translate-y-1/2 bg-white rounded-full cursor-pointer top-1/2"
        onClick={onClick}
      >
         <ChevronLeftIcon className="w-6 h-6 text-black" />
      </div>
    );
     const settings = {
        dots: true,
        infinite: true,
        arrows: true,
        speed: 500,
        slidesToShow: 3,  // عدد العناصر الظاهرة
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
    <section className="px-4 py-16" data-name="electronics-products" data-file="components/ElectronicsProducts.js">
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
            {filteredProducts.map((product, index) =>{
               const isFav = isFavorite(product);

               return (
              <div key={index} className="px-2">
              <div  className="overflow-hidden transition bg-white shadow-md rounded-xl hover:shadow-xl">
                <div className="h-64 overflow-hidden">
                  <img src={product.image} alt={product.name} className="object-cover w-full h-full transition duration-300 hover:scale-110" />
                </div>
                <div className="p-4">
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
  )
}

export default ElectronicsProducts;