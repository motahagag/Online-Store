import React, { useEffect, useState } from 'react';
import { api, auth } from '../../api/client';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { ChevronRightIcon, ChevronLeftIcon } from '@heroicons/react/24/solid';
import { FaStar } from 'react-icons/fa';
import { useI18n } from '../../i18n/useI18n';

const Testimonials = () => {
  const { t } = useI18n();


  const [newComment, setNewComment] = useState({ text: '', rating: 5 });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);

  const toCard = (r) => ({
    name: r.userName,
    image: `https://i.pravatar.cc/150?u=${encodeURIComponent(r.userName)}`,
    rating: r.rating,
    text: r.comment,
  });

  // التقييمات الحقيقية من السيرفر بتظهر الأول، وبعدها العينات التجريبية
  const [real, setReal] = useState([]);
  useEffect(() => {
    let off = false;
    api.testimonials().then((list) => !off && setReal(list.map(toCard))).catch(() => {});
    return () => {
      off = true;
    };
  }, []);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.text.trim()) return;
    if (!auth.requireLogin()) return; // لازم تسجيل دخول
    setSending(true);
    setMessage({ type: '', text: '' });
    try {
      await api.addTestimonial({ rating: newComment.rating, comment: newComment.text });
      setReal((await api.testimonials()).map(toCard));
      setNewComment({ text: '', rating: 5 });
      setMessage({ type: 'ok', text: t('Thank you! Your review was added.') });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setSending(false);
    }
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
    infinite: real.length > 3,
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
        <h2 className="mb-12 text-4xl font-bold text-center">{t("What Our Customers Say")}</h2>

        {/* Form إضافة تعليق */}
        {real.length === 0 ? (
          <p className="mb-24 text-lg text-center text-[var(--text-light)]">{t('No reviews yet. Be the first to share your experience!')}</p>
        ) : (
        <Slider {...settings}>
          {real.map((testimonial, index) => (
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
        )}

       <form 
  onSubmit={handleAddComment} 
  className="flex flex-col max-w-3xl gap-4 p-8 mx-auto mb-12 translate-y-20 border border-blue-200 shadow-xl bg-blue-50 rounded-3xl"
>
  <h3 className="mb-4 text-2xl font-bold text-center text-blue-800">{t("Leave a Comment")}</h3>
  <textarea
    placeholder={t("Your Comment")}
    className="w-full p-4 border border-blue-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-400 focus:outline-none"
    value={newComment.text}
    onChange={(e) => setNewComment({ ...newComment, text: e.target.value })}
    rows={4}
    required
  />
  <div className="flex items-center gap-4">
    <span className="font-semibold text-blue-800">{t("Rating:")}</span>
    <select
      value={newComment.rating}
      onChange={(e) => setNewComment({ ...newComment, rating: parseInt(e.target.value) })}
      className="p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
    >
      {[5,4,3,2,1].map(r => (
        <option key={r} value={r}>{r} {t("Stars")}</option>
      ))}
    </select>
  </div>
  {message.text && (
    <p role={message.type === 'error' ? 'alert' : 'status'} className={`text-center text-sm ${message.type === 'error' ? 'text-red-700' : 'text-green-700'}`}>{message.text}</p>
  )}
  <button 
    type="submit" 
    disabled={sending}
    className="px-6 py-3 mt-2 font-semibold text-white transition-all duration-300 bg-blue-600 rounded-lg hover:bg-blue-700"
  >
    {t("Add Comment")}
  </button>
</form>


      </div>
    </section>
  )
}

export default Testimonials;
