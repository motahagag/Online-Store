import React from 'react'
import Header from '../../Components/Header/Header';
import ProductDetail from '../../Components/ProductDetail/ProductDetail';
import Footer from '../../Components/Footer/Footer';

const ProductDetail_Page = () => {
  return (
   <div className="min-h-screen bg-gray-50" data-name="product-detail-app" data-file="product-detail-app.js">
        <Header />
        <ProductDetail />
        <Footer />
      </div>
  )
}

export default ProductDetail_Page;