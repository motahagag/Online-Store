import { useState } from "react";

const NewsLetters = () => {
     const [email, setEmail] = useState('');

      const handleSubmit = (e) => {
      e.preventDefault();
      alert('Thank you for subscribing!');
      setEmail('');
    };

  return (
    <section className="px-4 py-16" data-name="newsletter" data-file="components/Newsletter.js">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-4 text-4xl font-bold">Subscribe to Our Newsletter</h2>
          <p className="text-[var(--text-light)] text-lg mb-8">Get the latest updates on new products and upcoming sales</p>
          <form onSubmit={handleSubmit} className="flex flex-col justify-center gap-4 sm:flex-row">
            <input 
              type="email" 
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 max-w-md px-6 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
              required
            />
            <button type="submit" className="px-3 py-3 text-white transition bg-blue-600 rounded-lg hover:bg-blue-700">Subscribe</button>
          </form>
        </div>
      </section>
  )
}

export default NewsLetters