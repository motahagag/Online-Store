import { ADMIN_PATH } from './config';
import ResetPassword from './Pages/ResetPassword_Page/ResetPassword';
import VerifyEmail from './Pages/VerifyEmail_Page/VerifyEmail';
import VisitTracker from './Components/VisitTracker/VisitTracker';
import NotFound from './Pages/NotFound_Page/NotFound';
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
import RequireAuth from './Components/RequireAuth/RequireAuth';
import ErrorBoundary from './Components/ErrorBoundary/ErrorBoundary';
import Cart from './Pages/Cart_Page/Cart';
import ProductDetail_Page from './Pages/ProductDetail_Page/ProductDetail_Page';


function App() {

  return (
    <BrowserRouter>
      <ErrorBoundary>
      <VisitTracker />
      <Routes>
        <Route path='/' element={<HomePage />}/>
        <Route path='/shop' element={<Shop />}/>
        <Route path='/categories' element={<CategoriesPage />}/>
        <Route path='/about' element={<About_page/>} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/cart' element={<RequireAuth><Cart /></RequireAuth>} />
        <Route path='/Payment' element={<RequireAuth><Payment /></RequireAuth>} />
        <Route path='/Men' element={<Man />} />
        <Route path='/Women' element={<Women />} />
        <Route path='/Accessories' element={<Accessories />} />
        <Route path='/Favorite' element={<RequireAuth><Favourite /></RequireAuth>} />
        <Route path='/Electronics' element={<Electronics />} />
        <Route path='/Offers' element={<Offers />} />
        <Route path='/Dashboard' element={<Dashboard />} />
        <Route path='/Logout' element={<Logout />} />
        <Route path={ADMIN_PATH} element={<Admin/>} />
        <Route path='/ProductDetail' element={<ProductDetail_Page />} />
        <Route path='/reset-password' element={<ResetPassword />} />
        <Route path='/verify-email' element={<VerifyEmail />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  )
}

export default App
