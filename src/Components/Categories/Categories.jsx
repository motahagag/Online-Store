import React from 'react'
import { Link  } from 'react-router-dom';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { ChevronRightIcon, ChevronLeftIcon } from '@heroicons/react/24/solid';
import { useI18n } from '../../i18n/useI18n';

  const NextArrow = ({ onClick }) => (
  <div
    className="absolute right-0 z-20 p-2 text-black -translate-y-1/2 bg-white rounded-full cursor-pointer top-1/2"
    onClick={onClick}
  >
    <ChevronRightIcon className="w-6 h-6 text-black" />
  </div>
);

const PrevArrow = ({ onClick }) => (
  <div
    className="absolute left-0 z-20 p-2 text-black -translate-y-1/2 bg-white rounded-full cursor-pointer top-1/2"
    onClick={onClick}
  >
     <ChevronLeftIcon className="w-6 h-6 text-black" />
  </div>
);

const settings = {
    dots: true,
    infinite: true,
    arrows: true,
    speed: 500,
    slidesToShow: 3,  // عدد العناصر الظاهرة
    slidesToScroll: 1,
  nextArrow: <NextArrow />,
  prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };
  
const Categories = () => {
  const { t } = useI18n();
      const categories = [
      { name: 'Men', href :'/Men', image: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?w=600' },
      { name: 'Women',href :'/women', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600' },
      { name: 'Accessories',href :'/Accessories', image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600' },
      { name: 'Electronics',href :'/Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600' },
    ];
  return (
  <section className="py-16 px-4 bg-[var(--bg-light)]" data-name="categories" data-file="components/Categories.js">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-4xl font-bold text-center">{t("Shop by Category")}</h2>
                
                <Slider {...settings}>
                  {categories.map((category, index) => (
                    <div key={index} className='px-2' >
                    <div className="relative overflow-hidden transition shadow-lg cursor-pointer h-80 rounded-2xl hover:shadow-xl group">
                      <Link to={category.href}>
                      <img src={category.image} alt={category.name} className="object-cover w-full h-full transition duration-300 group-hover:scale-110" />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                        <h3 className="text-3xl font-bold text-white">{t(category.name)}</h3>
                      </div>
                      </Link>
                    </div>

                    </div>
                  ))}
                </Slider>
                </div>



           
              
      </section>
  )
}

export default Categories