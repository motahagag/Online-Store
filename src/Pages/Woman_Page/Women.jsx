import React from 'react'
import Header from '../../Components/Header/Header';
import WomanHeader from '../../Components/WomenHeader/WomanHeader';
import WomenCategories from '../../Components/WomenCategories/WomenCategories';
import WomenProducts from '../../Components/WomenProducts/WomenProducts';
import Footer from '../../Components/Footer/Footer';


const Women = () => {
    const [selectedSubcategory, setSelectedSubcategory] = React.useState('All');
  return (
      <div className="min-h-screen bg-white" data-name="women-app" data-file="women-app.js">
        <Header />
        <WomanHeader />
        <WomenCategories 
          selectedSubcategory={selectedSubcategory}
          setSelectedSubcategory={setSelectedSubcategory}
        />
        <WomenProducts selectedSubcategory={selectedSubcategory} />
        <Footer />
      </div>
  )
}

export default Women;