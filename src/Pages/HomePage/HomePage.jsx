
import Header from '../../Components/Header/Header'
import Hero from '../../Components/Hero/Hero'
import Categories from '../../Components/Categories/Categories'
import FeaturedProducts from '../../Components/Featuerd Products/FeaturedProducts'
import PrompBanner from '../../Components/Promp panner/PrompBanner'
import Testimonials from '../../Components/Testimonials/Testimonials'
import NewsLetters from '../../Components/NewsLetters/NewsLetters'
import Footer from '../../Components/Footer/Footer'
import Shop from '../Shop/Shop_page/Shop'
const HomePage = ({ addToCart }) => {
  return (
    <>
    <Header />
          <main>
            <Hero />
            <Categories />
            <FeaturedProducts addToCart={addToCart} />
            <PrompBanner />
            <Testimonials />
            <NewsLetters />
        </main>
      <Footer />
    </>
  )
}

export default HomePage;