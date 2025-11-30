import React, { useState } from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { ChevronRightIcon, ChevronLeftIcon } from '@heroicons/react/24/solid';
import { FaStar } from 'react-icons/fa';

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([
    { name: 'Sarah Johnson', image: 'https://i.pravatar.cc/150?img=1', rating: 5, text: 'Amazing quality and fast shipping! Love shopping here.' },
    { name: 'Michael Chen', image: 'https://i.pravatar.cc/150?img=13', rating: 5, text: 'Best online store experience. Great customer service!' },
    { name: 'Emma Williams', image: 'https://i.pravatar.cc/150?img=5', rating: 5, text: 'Fantastic products at great prices. Highly recommended!' },
    { name: 'David Brown', image: 'https://i.pravatar.cc/150?img=12', rating: 4, text: 'Wide selection and excellent quality. Will shop again!' }
  ]);

  const [newComment, setNewComment] = useState({ name: '', text: '', rating: 5 });

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.name || !newComment.text) return;
    
    const newTestimonial = {
      ...newComment,
      image: `https://i.pravatar.cc/150?u=${newComment.name}`, // صورة مولدة
    };

    setTestimonials([newTestimonial, ...testimonials]); // نضيف التعليق في البداية
    setNewComment({ name: '', text: '', rating: 5 }); // إعادة تهيئة الفورم
  };

  const NextArrow = ({ onClick }) => (
    <div
      className="absolute right-[-30px] z-20 p-2 bg-white rounded-full shadow-lg cursor-pointer top-1/2 -translate-y-1/2"
      onClick={onClick}
    >
      <ChevronRightIcon className="w-6 h-6 text-black" />
    </div>
  );

  const PrevArrow = ({ onClick }) => (
    <div
      className="absolute left-[-30px] z-20 p-2 bg-white rounded-full shadow-lg cursor-pointer top-1/2 -translate-y-1/2"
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
    slidesToShow: 3,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="py-16 px-4 bg-[var(--bg-light)]">
      <div className="relative mx-auto max-w-7xl">
        <h2 className="mb-12 text-4xl font-bold text-center">What Our Customers Say</h2>

        {/* Form إضافة تعليق */}
        <Slider {...settings}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className="px-3">
              <div className="flex flex-col items-center p-6 transition-transform duration-300 bg-white shadow-lg h-96 rounded-2xl hover:shadow-2xl hover:scale-105">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-24 h-24 mb-4 border-4 border-blue-600 rounded-full shadow-md"
                />
                <h4 className="mb-2 text-lg font-semibold">{testimonial.name}</h4>
                <div className="flex mb-4 text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => <FaStar key={i} />)}
                </div>
                <p className="text-center text-gray-600">{testimonial.text}</p>
              </div>
            </div>
          ))}
        </Slider>

       <form 
  onSubmit={handleAddComment} 
  className="flex flex-col max-w-3xl gap-4 p-8 mx-auto mb-12 translate-y-20 border border-blue-200 shadow-xl bg-blue-50 rounded-3xl"
>
  <h3 className="mb-4 text-2xl font-bold text-center text-blue-800">Leave a Comment</h3>
  <input
    type="text"
    placeholder="Your Name"
    className="w-full p-4 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
    value={newComment.name}
    onChange={(e) => setNewComment({ ...newComment, name: e.target.value })}
    required
  />
  <textarea
    placeholder="Your Comment"
    className="w-full p-4 border border-blue-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-400 focus:outline-none"
    value={newComment.text}
    onChange={(e) => setNewComment({ ...newComment, text: e.target.value })}
    rows={4}
    required
  />
  <div className="flex items-center gap-4">
    <span className="font-semibold text-blue-800">Rating:</span>
    <select
      value={newComment.rating}
      onChange={(e) => setNewComment({ ...newComment, rating: parseInt(e.target.value) })}
      className="p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
    >
      {[5,4,3,2,1].map(r => (
        <option key={r} value={r}>{r} Stars</option>
      ))}
    </select>
  </div>
  <button 
    type="submit" 
    className="px-6 py-3 mt-2 font-semibold text-white transition-all duration-300 bg-blue-600 rounded-lg hover:bg-blue-700"
  >
    Add Comment
  </button>
</form>


      </div>
    </section>
  )
}

export default Testimonials;
