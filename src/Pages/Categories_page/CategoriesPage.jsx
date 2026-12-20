import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from '../../Components/Header/Header';
import CategoriesHeader from '../../Components/CategoriesHeader/CategoriesHeader';
import CategoryCards from '../../Components/CategoryCards/CategoryCards';
import CategoryProducts from '../../Components/CategoryProducts/CategoryProducts';
import Footer from '../../Components/Footer/Footer';



const CategoriesPage = () => {
    const [selectedCategory, setSelectedCategory] = React.useState('All');
  return (
     <div className="min-h-screen bg-white">
      <Header />
      <CategoriesHeader />
      <CategoryCards selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
      <CategoryProducts selectedCategory={selectedCategory} />
      <Footer />
    </div>
  )

}


export default CategoriesPage