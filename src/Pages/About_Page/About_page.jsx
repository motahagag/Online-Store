import React from 'react'
import Header from '../../Components/Header/Header';
import AboutHeader from '../../Components/AboutHeader/AboutHeader';
import OurStory from '../../Components/OurStory/OurStory';
import OurMission from '../../Components/OurMission/OurMission';
import OurValues from '../../Components/OurValues/OurValues';
import OurTeam from '../../Components/OurTeam/OurTeam';
import Footer from '../../Components/Footer/Footer';


const About_page = () => {
  return (
    <div className="min-h-screen bg-white" data-name="about-app" data-file="about-app.js">
        <Header />
        <AboutHeader />
        <OurStory />
        <OurMission />
        <OurValues />
        <OurTeam />
        <Footer />
      </div>
  )
}

export default About_page;