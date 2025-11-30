import React, { useState } from 'react';
import { ArrowLeftIcon } from '@heroicons/react/24/solid';

const ProductDetail = ({ product, onClose }) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || null);
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || null );
  const [quantity, setQuantity] = useState(1);


  return (
    <section className="py-8">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <button
          onClick={onClose}
          className="mb-6 text-[var(--primary-color)] hover:underline"
        >
        <ArrowLeftIcon className="w-5 h-5" />
          Back
        </button>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            
          <div className="bg-white rounded-xl overflow-hidden border border-[var(--border-color)]">
            <img src={product.image} alt={product.name} className="object-cover w-full h-[550px]"/>
          </div>

          <div>
            <span className="text-sm text-[var(--primary-color)] font-medium">{product.category}</span>
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mt-2 mb-4">{product.name}</h1>
            <div className="text-3xl font-bold text-[var(--primary-color)] mb-6">${product.price}</div>
            <p className="text-[var(--text-secondary)] mb-8 leading-relaxed">{product.description}</p>

            <div className="space-y-6">
              <div>
                <label className="block mb-2 text-sm font-semibold">Size</label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border rounded-lg transition-colors ${selectedSize === size ? 'border-[var(--primary-color)] bg-[var(--secondary-color)] text-[var(--primary-color)]' : 'border-[var(--border-color)] hover:border-[var(--primary-color)]'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm font-semibold">Color</label>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 border rounded-lg transition-colors ${selectedColor === color ? 'border-[var(--primary-color)] bg-[var(--secondary-color)] text-[var(--primary-color)]' : 'border-[var(--border-color)] hover:border-[var(--primary-color)]'}`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm font-semibold">Quantity</label>
                <div className="flex items-center gap-3">
                  <button onClick={() => setQuantity(Math.max(1, quantity-1))} className="flex items-center justify-center w-10 h-10 border rounded-lg">-</button>
                  <span className="w-12 text-xl font-semibold text-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity+1)} className="flex items-center justify-center w-10 h-10 border rounded-lg">+</button>
                </div>
              </div>

              <button className="w-full py-3 text-white bg-blue-600 rounded-lg">Add to Cart</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
