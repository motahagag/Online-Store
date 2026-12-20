import React from 'react'
import Header from '../../Components/Header/Header';
import OfferHeader from '../../Components/OffersHeader/OfferHeader';
import FeaturedDeals from '../../Components/FeaturedDeals/FeaturedDeals';
import FlashSales from '../../Components/FlashSales/FlashSales';
import CategoryDeals from '../../Components/CategoryDeals/CategoryDeals';
import Footer from '../../Components/Footer/Footer';

const Offers = () => {
  return (
    <div className="min-h-screen bg-white" data-name="offers-app" data-file="offers-app.js">
        <Header />
        <OfferHeader />
        <FeaturedDeals />
        <FlashSales />
        <CategoryDeals />
        <Footer />
      </div>
  )
}

export default Offers;