import React from 'react'
import Header from '../../Components/Header/Header'
import FavoritesHeader from '../../Components/FavoritesHeader/FavoritesHeader';
import FavoritesList from '../../Components/FavoritesList/FavoritesList';
import Footer from '../../Components/Footer/Footer';

const Favourite = () => {
  return (
    <div className="min-h-screen bg-white" data-name="favorites-app" data-file="favorites-app.js">
        <Header />
        <FavoritesHeader />
        <FavoritesList />
        <Footer />
      </div>
  )
}

export default Favourite;