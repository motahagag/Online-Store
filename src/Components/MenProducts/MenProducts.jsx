import React from 'react'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { HeartIcon,ChevronRightIcon, ChevronLeftIcon } from '@heroicons/react/24/solid';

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

const MenProducts = ({addToCart, selectedSubcategory }) => {
    const allProducts = [
      { id: 1,  name: 'Classic White Sneakers', price: 89.99, subcategory: 'Shoes', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400' },
      { id: 2, name: 'Casual Denim Jacket', price: 79.99, subcategory: 'Clothing', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400' },
      { id: 3,name: 'Running Shoes', price: 119.99, subcategory: 'Shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' },
      { id: 4,name: 'Leather Watch', price: 149.99, subcategory: 'Accessories', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400' },
      { id: 5,name: 'Cotton T-Shirt', price: 29.99, subcategory: 'Clothing', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400' },
      { id: 6,name: 'Sports Joggers', price: 59.99, subcategory: 'Sportswear', image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400' },
      { id: 7,name: 'Leather Belt', price: 39.99, subcategory: 'Accessories', image: 'https://plus.unsplash.com/premium_photo-1759432614669-7a70d8a763fa?w=400&auto=format&fit=crop'},
      { id: 8,name: 'Polo Shirt', price: 49.99, subcategory: 'Clothing', image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400' }
    ];
    const filteredProducts = selectedSubcategory === 'All' ? allProducts : allProducts.filter(p => p.subcategory === selectedSubcategory);
    const [favorites, setFavorites] = React.useState([]);
      const toggleFavorite = (product) => {
        const isFav = favorites.some(fav => fav.id === product.id);
        if (isFav) {
          setFavorites(favorites.filter(fav => fav.id !== product.id));
        } else {
          setFavorites([...favorites, product]);
        }
      };
    
  return (
    <section className="px-4 py-16" data-name="men-products" data-file="components/MenProducts.js">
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
              const isFav= favorites.some(fav => fav.id === product.id);
              return(
            <div key={index} className='px-2' >
              <div  className="overflow-hidden transition bg-white shadow-md rounded-xl hover:shadow-xl">
                <div className="h-64 overflow-hidden">
                  <img src={product.image} alt={product.name} className="object-cover w-full h-full transition duration-300 hover:scale-110" />
                </div>
                <div className="p-4">
                  <p className="text-xs text-[var(--text-light)] mb-1">{product.subcategory}</p>
                  <h3 className="mb-2 text-lg font-semibold">{product.name}</h3>
                  <p className="text-[var(--primary-color)] text-xl font-bold mb-4">${product.price}</p>
                  <div className='flex items-center justify-between mt-5'>
                  <button onClick={() => addToCart(product)} className="w-full btn-primary px-7 py-3 font-semibold text-white transition-all bg-blue-600 rounded-lg hover:bg-blue-700 hover:opacity-90 transition-all;">Add to Cart</button>
                     <button
                      onClick={() => toggleFavorite(product)}
                      className={` flex items-center justify-center ml-5 w-20 h-20 rounded-full transition ${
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
            } )}


          </Slider>
        </div>
      </section>
  )
}

export default MenProducts;