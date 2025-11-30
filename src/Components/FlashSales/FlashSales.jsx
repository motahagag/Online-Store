import React from 'react'

const FlashSales = () => {
     const flashProducts = [
      { name: 'Smart Watch', price: 149.99, originalPrice: 249.99, discount: 40, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' },
      { name: 'Designer Sunglasses', price: 39.99, originalPrice: 89.99, discount: 55, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400' },
      { name: 'Leather Backpack', price: 49.99, originalPrice: 99.99, discount: 50, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400' },
      { name: 'Running Shoes', price: 79.99, originalPrice: 149.99, discount: 47, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' }
    ];
  return (
    <section className="px-4 py-16" data-name="flash-sales" data-file="components/FlashSales.js">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <div className="flex items-center justify-center w-12 h-12 mr-4 bg-red-100 rounded-full">
                <div className="text-2xl text-red-600 icon-zap"></div>
              </div>
              <div>
                <h2 className="text-3xl font-bold">Flash Sales</h2>
                <p className="text-[var(--text-light)]">Hurry! Limited stock available</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {flashProducts.map((product, index) => (
              <div key={index} className="overflow-hidden transition bg-white shadow-md rounded-xl hover:shadow-xl">
                <div className="relative h-64 overflow-hidden">
                  <span className="absolute z-10 px-3 py-1 text-sm font-bold text-white bg-red-600 rounded-full top-3 right-3">
                    -{product.discount}%
                  </span>
                  <img src={product.image} alt={product.name} className="object-cover w-full h-full transition duration-300 hover:scale-110" />
                </div>
                <div className="p-4">
                  <h3 className="mb-2 text-lg font-semibold">{product.name}</h3>
                  <div className="flex items-baseline mb-4">
                    <span className="text-2xl font-bold text-[var(--primary-color)]">${product.price}</span>
                    <span className="ml-2 text-sm text-gray-400 line-through">${product.originalPrice}</span>
                  </div>
                  <button className="w-full btn-primary w-full btn-primary px-7 py-3 font-semibold text-white transition-all bg-blue-600 rounded-lg hover:bg-blue-700 hover:opacity-90 transition-all;">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default FlashSales;