import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './index.css'
import HomePage from './Pages/HomePage/HomePage';
import Shop from './Pages/Shop/Shop_page/Shop';
import CategoriesPage from './Pages/Categories_page/CategoriesPage';
import About_page from './Pages/About_Page/About_page';
import Contact from './Pages/Contact_Page/Contact';
import Payment from './Pages/Payment_Page/Payment';
import Man from './Pages/Man_page/Man';
import Women from './Pages/Woman_Page/Women';
import Accessories from './Pages/Accessories_Page/Accessories';
import Favourite from './Pages/Favourite_page/Favourite';
import Electronics from './Pages/Electronics_Page/Electronics';
import Offers from './Pages/Offers_Page/Offers';
import Dashboard from './Pages/Dashboard/Dashboard';
import Logout from './Pages/Logout_Page/Logout';
import Admin from './Pages/Admin_Page/Admin';
import ProductDetail_Page from './Pages/ProductDetail_Page/ProductDetail_Page';


function App() {

   const [cart, setCart] = useState([]); // السلة هنا
   

  const addToCart = (product) => {
     setCart(prev => {
      const existing = prev.find(item => item.name === product.name);
      if (existing) {
        return prev.map(item =>
          item.name === product.name ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
    
  }
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage cart={cart}  addToCart={addToCart}/>}/>
        <Route path='/shop' element={<Shop cart={cart}  addToCart={addToCart}/>}/>
        <Route path='/categories' element={<CategoriesPage />}/>
        <Route path='/about' element={<About_page/>} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/Payment' element={<Payment  cart={cart} setCart={setCart} />} />
        <Route path='/Men' element={<Man />} />
        <Route path='/Women' element={<Women />} />
        <Route path='/Accessories' element={<Accessories />} />
        <Route path='/Favorite' element={<Favourite  />} />
        <Route path='/Electronics' element={<Electronics />} />
        <Route path='/Offers' element={<Offers />} />
        <Route path='/Dashboard' element={<Dashboard />} />
        <Route path='/Logout' element={<Logout />} />
        <Route path='/Admin' element={<Admin/>} />
        <Route path='/ProductDetail' element={<ProductDetail_Page />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
