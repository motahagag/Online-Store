import React from 'react'
import Header from '../../Components/Header/Header';
import ElectronicsHeader from '../../Components/ElectronicsHeader/ElectronicsHeader';
import ElectronicsCategories from '../../Components/ElectronicsCategories/ElectronicsCategories';
import ElectronicsProducts from '../../Components/ElectronicsProducts/ElectronicsProducts';
import Footer from '../../Components/Footer/Footer';

const Electronics = () => {
    const [selectedSubcategory, setSelectedSubcategory] = React.useState('All');
  return (
    <div className="min-h-screen bg-white" data-name="electronics-app" data-file="electronics-app.js">
        <Header />
        <ElectronicsHeader />
        <ElectronicsCategories 
          selectedSubcategory={selectedSubcategory}
          setSelectedSubcategory={setSelectedSubcategory}
        />
        <ElectronicsProducts selectedSubcategory={selectedSubcategory} />
        <Footer />
      </div>
  )
}

export default Electronics;