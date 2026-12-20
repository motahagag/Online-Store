import React from 'react'
import Header from '../../Components/Header/Header';
import LogoutConfirmation from '../../Components/LogoutConfirmation/LogoutConfirmation';
import Footer from '../../Components/Footer/Footer';

const Logout_Page = () => {
  return (
      <div className="min-h-screen bg-[var(--bg-light)]" data-name="logout-app" data-file="logout-app.js">
        <Header />
        <LogoutConfirmation />
        <Footer />
      </div>
  )
}

export default Logout_Page;