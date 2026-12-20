import React from 'react';
import Header from '../../Components/Header/Header';
import ContactHeader from '../../Components/ContactHeader/ContactHeader';
import ContactInfo from '../../Components/ContactInfo/ContactInfo';
import ContactForm from '../../Components/ContactForm/ContactForm';
import Footer from '../../Components/Footer/Footer';
const Contact = () => {
  return (
    <div className="min-h-screen bg-white" data-name="contact-app" data-file="contact-app.js">
        <Header />
        <ContactHeader />
        <ContactInfo />
        <ContactForm />
        <Footer />
      </div>
  )
}


export default Contact