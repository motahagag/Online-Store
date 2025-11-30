import React from 'react'

const ProductManagement = () => {
    const [products, setProducts] = React.useState([
      { id: 1, name: 'Classic White Sneakers', price: 89.99, category: 'Men', stock: 45 },
      { id: 2, name: 'Leather Crossbody Bag', price: 129.99, category: 'Women', stock: 23 },
      { id: 3, name: 'Wireless Headphones', price: 199.99, category: 'Electronics', stock: 67 }
    ]);
    const [showAddModal, setShowAddModal] = React.useState(false);
    const [editingProduct, setEditingProduct] = React.useState(null);
    const handleDelete = (id) => {
      if (confirm('Are you sure you want to delete this product?')) {
        setProducts(products.filter(p => p.id !== id));
      }
    };

  return (
     <div data-name="product-management" data-file="components/ProductManagement.js">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Product Management</h1>
          <button onClick={() => setShowAddModal(true)} className="btn-primary">
            Add New Product
          </button>
        </div>

        <div className="overflow-hidden bg-white shadow-md rounded-xl">
          <table className="w-full">
            <thead className="bg-[var(--bg-light)]">
              <tr>
                <th className="px-6 py-3 text-sm font-semibold text-left">Product Name</th>
                <th className="px-6 py-3 text-sm font-semibold text-left">Category</th>
                <th className="px-6 py-3 text-sm font-semibold text-left">Price</th>
                <th className="px-6 py-3 text-sm font-semibold text-left">Stock</th>
                <th className="px-6 py-3 text-sm font-semibold text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t">
                  <td className="px-6 py-4">{product.name}</td>
                  <td className="px-6 py-4">{product.category}</td>
                  <td className="px-6 py-4">${product.price}</td>
                  <td className="px-6 py-4">{product.stock}</td>
                  <td className="px-6 py-4">
                    <button onClick={() => setEditingProduct(product)} className="mr-3 text-blue-600 hover:text-blue-800">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(product.id)} className="text-red-600 hover:text-red-800">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
  )
}

export default ProductManagement;