import React from 'react'

const  EmptyFavorites = ()=>{
    return(
        <div className="py-16 text-center">
      <div className="flex items-center justify-center w-24 h-24 mx-auto mb-6 bg-pink-100 rounded-full">
        <div className="text-4xl text-pink-600 icon-heart"></div>
      </div>
      <h2 className="mb-4 text-2xl font-bold">Your Favorites is Empty</h2>
      <p className="text-[var(--text-light)] text-lg mb-8">Start adding items you love to your favorites!</p>
      <a href="/shop" className="inline-block btn-primary">
        Browse Products
      </a>
    </div>
    );
}
const FavoritesList = () => {
    const [favorites, setFavorites] = React.useState([
      { id: 1, name: 'Classic White Sneakers', price: 89.99, category: 'Men', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400' },
      { id: 2, name: 'Leather Crossbody Bag', price: 129.99, category: 'Women', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400' },
      { id: 3, name: 'Wireless Headphones', price: 199.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400' },
      { id: 4, name: 'Summer Sunglasses', price: 59.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400' }
    ]);
     const removeFavorite = (id) => {
      setFavorites(favorites.filter(item => item.id !== id));
    };
  return (
    <section className="px-4 py-16" data-name="favorites-list" data-file="components/FavoritesList.js">
        <div className="mx-auto max-w-7xl">
          {favorites.length === 0 ? (
            <EmptyFavorites />
          ) : (
            <>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">{favorites.length} {favorites.length === 1 ? 'Item' : 'Items'}</h2>
                <button 
                  onClick={() => setFavorites([])}
                  className="font-medium text-red-600 hover:text-red-700"
                >
                  Clear All
                </button>
              </div>
              
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {favorites.map((product) => (
                  <div key={product.id} className="relative overflow-hidden transition bg-white shadow-md rounded-xl hover:shadow-xl">
                    <button
                      onClick={() => removeFavorite(product.id)}
                      className="absolute z-10 flex items-center justify-center w-10 h-10 transition bg-white rounded-full shadow-md top-3 right-3 hover:bg-red-50"
                    >
                      <div className="text-lg text-red-600 icon-x"></div>
                    </button>
                    <div className="h-64 overflow-hidden">
                      <img src={product.image} alt={product.name} className="object-cover w-full h-full transition duration-300 hover:scale-110" />
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-[var(--text-light)] mb-1">{product.category}</p>
                      <h3 className="mb-2 text-lg font-semibold">{product.name}</h3>
                      <p className="text-[var(--primary-color)] text-xl font-bold mb-4">${product.price}</p>
                      <button className="w-full btn-primary">Add to Cart</button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
  )
}

export default FavoritesList;