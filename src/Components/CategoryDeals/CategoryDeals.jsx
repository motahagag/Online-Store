import React from 'react'

const CategoryDeals = () => {
     const categoryDeals = [
      { 
        category: 'Electronics', 
        discount: 'Up to 50% Off',
        image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600',
        color: 'from-blue-500 to-blue-600'
      },
      { 
        category: 'Fashion', 
        discount: 'Up to 60% Off',
        image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600',
        color: 'from-pink-500 to-pink-600'
      },
      { 
        category: 'Accessories', 
        discount: 'Up to 40% Off',
        image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600',
        color: 'from-purple-500 to-purple-600'
      }
    ];
  return (
    <section className="py-16 px-4 bg-[var(--bg-light)]" data-name="category-deals" data-file="components/CategoryDeals.js">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-3xl font-bold text-center">Shop by Category Deals</h2>
          
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {categoryDeals.map((deal, index) => (
              <div key={index} className="relative overflow-hidden shadow-lg cursor-pointer h-80 rounded-2xl group">
                <img src={deal.image} alt={deal.category} className="object-cover w-full h-full transition duration-300 group-hover:scale-110" />
                <div className={`absolute inset-0 bg-gradient-to-t ${deal.color} opacity-80 flex flex-col items-center justify-center text-white`}>
                  <h3 className="mb-2 text-3xl font-bold">{deal.category}</h3>
                  <p className="mb-4 text-xl font-semibold">{deal.discount}</p>
                  <button className="bg-white text-[var(--text-dark)] px-6 py-2 rounded-lg font-medium hover:bg-opacity-90 transition">
                    Shop Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default CategoryDeals;