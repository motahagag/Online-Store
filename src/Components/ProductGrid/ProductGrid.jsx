import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { ChevronRightIcon, ChevronLeftIcon, HeartIcon, InformationCircleIcon, ShoppingCartIcon } from '@heroicons/react/24/solid';
import ProductDetail from "../ProductDetail/ProductDetail";
import { useCart } from '../../context/useCart';
import { useProducts } from '../../hooks/useProducts';
import { useI18n } from '../../i18n/useI18n';
import { useFavorites } from '../../context/useFavorites';

const ProductGrid = ({ selectedCategory, priceRange }) => {
  const { t, formatPrice } = useI18n();
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [sortBy, setSortBy] = useState("featured");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const staticProducts = [
    { id: 1, name: 'Classic White Sneakers', price: 89.99, category: 'Men', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400', sizes: ['7','8','9','10','11'], colors: ['White','Black','Gray'], description: 'Premium white sneakers crafted with high-quality materials.' },
    { id: 2, name: 'Leather Crossbody Bag', price: 129.99, category: 'Women', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400', sizes: ['One Size'], colors: ['Brown','Black'], description: 'Stylish leather bag with adjustable strap.' },
    { id: 3, name: 'Wireless Headphones', price: 199.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', sizes: ['One Size'], colors: ['Black','White'], description: 'High-quality wireless headphones with noise cancellation.' },
    { id: 4, name: 'Casual Denim Jacket', price: 79.99, category: 'Men', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', sizes: ['S','M','L','XL'], colors: ['Blue','Light Blue'], description: 'Classic denim jacket with modern fit.' },
    { id: 5, name: 'Smart Watch', price: 249.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', sizes: ['One Size'], colors: ['Black','Silver','Rose Gold'], description: 'Advanced smartwatch with fitness tracking.' },
    { id: 6, name: 'Summer Sunglasses', price: 59.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400', sizes: ['One Size'], colors: ['Black','Tortoise'], description: 'UV protection sunglasses with polarized lenses.' },
    { id: 7, name: 'Canvas Backpack', price: 69.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', sizes: ['One Size'], colors: ['Brown','Black'], description: 'Durable canvas backpack with multiple compartments.' },
    { id: 8, name: 'Running Shoes', price: 119.99, category: 'Men', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', sizes: ['7','8','9','10','11'], colors: ['Red','Blue','Black'], description: 'Comfortable running shoes for daily workouts.' },
    { id: 9, name: 'Floral Summer Dress', price: 89.99, category: 'Women', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400', sizes: ['S','M','L'], colors: ['Red','Yellow'], description: 'Lightweight floral dress for summer.' },
    { id: 10, name: 'Leather Wallet', price: 49.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400', sizes: ['One Size'], colors: ['Brown','Black'], description: 'Compact leather wallet with multiple slots.' }
  ];
  const { products: apiProducts } = useProducts({});
  const allProducts = apiProducts ?? staticProducts;

  let filteredProducts = allProducts.filter(product => {
    const categoryMatch = selectedCategory === "All" || product.category === selectedCategory;
    const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
    return categoryMatch && priceMatch;
  });

  if(sortBy === "price-low") filteredProducts.sort((a,b) => a.price - b.price);
  else if(sortBy === "price-high") filteredProducts.sort((a,b) => b.price - a.price);


 const NextArrow = ({ onClick }) => (
  <div
    className="absolute right-[-36px] top-1/2 -translate-y-1/2 z-20 p-2 bg-white rounded-full shadow-sm cursor-pointer"
    onClick={onClick}
  >
    <ChevronRightIcon className="w-6 h-6 text-black" />
  </div>
);

  const PrevArrow = ({ onClick }) => (
    <div className="absolute left-[-36px] z-20 p-2 -translate-y-1/2 bg-white rounded-full cursor-pointer top-1/2" onClick={onClick}>
      <ChevronLeftIcon className="w-6 h-6 text-black"/>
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
      { breakpoint: 1280, settings: { slidesToShow: 3 }},
      { breakpoint: 1024, settings: { slidesToShow: 2 }},
      { breakpoint: 640, settings: { slidesToShow: 1 }},
    ]
  };

  return (
    <div className="relative lg:col-span-3">
      <div className="flex items-center justify-between mb-6">
        <p className="text-[var(--text-light)]">{t("Showing")} {filteredProducts.length} {t("products")}</p>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg">
          <option value="featured">{t("Featured")}</option>
          <option value="price-low">{t("Price: Low to High")}</option>
          <option value="price-high">{t("Price: High to Low")}</option>
        </select>
      </div>
      <div className="relative px-10">
        <Slider {...settings}>
          {filteredProducts.map(product => {
            const isFav = isFavorite(product);
            return (
              <div key={product.id} className="px-2">
                <div className="overflow-hidden transition bg-white shadow-md rounded-xl hover:shadow-xl">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="object-cover w-full cursor-pointer h-52"
                    onClick={() => setSelectedProduct(product)}
                  />
                  <div className="flex flex-col gap-4 p-4">
                    <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
                    <p className="text-[var(--primary-color)] text-xl font-bold">{formatPrice(product.price)}</p>

                    <div className="flex items-center gap-4 mt-4">
                      <button
                        onClick={() => addToCart(product)}
                        className="flex-1 px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                      >
                        <ShoppingCartIcon className="w-5 h-5" />
                        <span>{t('addToCart')}</span>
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
                      className="flex items-center justify-center w-full gap-2 px-5 py-2 text-white bg-green-600 rounded-lg hover:bg-blue-700"
                    >
                      <InformationCircleIcon className="w-6 h-6 text-white" />
                      {t("Details")}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </Slider>
      </div>

      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={() => setSelectedProduct(null)}
        >
          <div onClick={e => e.stopPropagation()} className="w-full max-w-7xl max-h-[92dvh] overflow-y-auto bg-white rounded-xl">
            <ProductDetail product={selectedProduct} onClose={() => setSelectedProduct(null)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;