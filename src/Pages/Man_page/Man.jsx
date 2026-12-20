import React from 'react'
import Header from '../../Components/Header/Header'
import MenHeader from '../../Components/MenHeader/MenHeader';
import MenCategories from '../../Components/MenCategories/MenCategories';
import MenProducts from '../../Components/MenProducts/MenProducts';
import Footer from '../../Components/Footer/Footer'



const Man = () => {
    const [selectedSubcategory, setSelectedSubcategory] = React.useState('All');
  return (
     <div className="min-h-screen bg-white" data-name="men-app" data-file="men-app.js">
        <Header />
        <MenHeader />
        <MenCategories 
          selectedSubcategory={selectedSubcategory}
          setSelectedSubcategory={setSelectedSubcategory}
        />
        <MenProducts selectedSubcategory={selectedSubcategory} />
        <Footer />
      </div>
  )
}
export default Man;