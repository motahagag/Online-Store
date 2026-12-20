import React from 'react';
import Header from '../../Components/Header/Header';
import AccessoriesHeader from '../../Components/AccessoriesHeader/AccessoriesHeader';
import AccessoriesCategories from '../../Components/AccessoriesCategories/AccessoriesCategories';
import AccessoriesProducts from '../../Components/AccessoriesProducts/AccessoriesProducts';
import Footer from '../../Components/Footer/Footer'

const Accessories = () => {
     const [selectedSubcategory, setSelectedSubcategory] = React.useState('All');
  return (
    <div className="min-h-screen bg-white" data-name="accessories-app" data-file="accessories-app.js">
        <Header />
        <AccessoriesHeader />
        <AccessoriesCategories 
          selectedSubcategory={selectedSubcategory}
          setSelectedSubcategory={setSelectedSubcategory}
        />
        <AccessoriesProducts selectedSubcategory={selectedSubcategory} />
        <Footer />
      </div>
  )
}

export default Accessories;