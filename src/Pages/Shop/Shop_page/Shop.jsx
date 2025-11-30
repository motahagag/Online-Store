import React, { useState } from 'react';
import Header from '../../../Components/Header/Header'
import ShopHeader from '../../../Components/ShopHeader/ShopHeader'
import Filter from '../../../Components/Filter/Filter'
import ProductGrid from '../../../Components/ProductGrid/ProductGrid'
import Categories from '../../../Components/Categories/Categories';
import Footer from '../../../Components/Footer/Footer'
import '../../../index.css'

const Shop = () => {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const addToCart = (product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        // لو المنتج موجود نزود quantity
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // لو جديد، نضيفه مع quantity=1
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };
  
  return (
    <>
    <Header />
    <ShopHeader />
    <div className="grid min-h-screen grid-cols-1 gap-6 px-4 mx-auto mt-6 mb-7 max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-4">
          <div className="translate-x-[-20px] lg:col-span-1">
            <Filter 
              selectedCategory={selectedCategory} 
              setSelectedCategory={setSelectedCategory} 
              priceRange={priceRange} 
              setPriceRange={setPriceRange} 
            />
          </div>
          <div className='lg:col-span-3'>
            <ProductGrid 
            selectedCategory={selectedCategory}
            priceRange={priceRange}
            addToCart={addToCart}
            />
          </div>
    </div>
    <Footer />
    </>
  )
}

export default Shop;