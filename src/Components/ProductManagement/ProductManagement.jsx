import React from 'react'
import { api, uploadImage } from '../../api/client'
import { useI18n } from '../../i18n/useI18n';

const CATEGORIES = ['Men', 'Women', 'Electronics', 'Accessories']
const emptyForm = {
  name: '', price: '', category: 'Men', subCategory: '', image: '', description: '', stock: '0', isFeatured: false,
  sizes: '', colors: '',
}

const toForm = (p) => ({
  name: p.name, price: String(p.price), category: p.category, subCategory: p.subCategory || '', image: p.image || '',
  description: p.description || '', stock: String(p.stock), isFeatured: !!p.isFeatured,
  sizes: (p.sizes || []).join(', '), colors: (p.colors || []).join(', '),
})

const toPayload = (f) => ({
  name: f.name.trim(),
  price: Number(f.price),
  category: f.category,
  subCategory: f.subCategory.trim(),
  image: f.image.trim(),
  description: f.description.trim(),
  stock: Number.parseInt(f.stock, 10) || 0,
  isFeatured: f.isFeatured,
  sizes: f.sizes.split(',').map((x) => x.trim()).filter(Boolean),
  colors: f.colors.split(',').map((x) => x.trim()).filter(Boolean),
})

const ProductManagement = () => {
  const { t, formatPrice } = useI18n();
  const [products, setProducts] = React.useState([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState('')
  const [editing, setEditing] = React.useState(null) // null = مقفول، {} = منتج جديد، {id,...} = تعديل
  const [form, setForm] = React.useState(emptyForm)
  const [saving, setSaving] = React.useState(false)
  const [uploading, setUploading] = React.useState(false)

  const load = React.useCallback(async () => {
    setLoading(true)
    try {
      setProducts(await api.getProducts())
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => { load() }, [load])

  const openAdd = () => { setForm(emptyForm); setEditing({}) }
  const openEdit = (p) => { setForm(toForm(p)); setEditing(p) }
  const handleField = (e) => {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const { url } = await uploadImage(file)
      setForm((f) => ({ ...f, image: url }))
    } catch (err) {
      setError(err.message)
    } finally {
      setUploading(false)
    }
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const payload = toPayload(form)
      if (editing?.id) await api.updateProduct(editing.id, payload)
      else await api.createProduct(payload)
      setEditing(null)
      await load()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm(t('Are you sure you want to delete this product?'))) return
    try {
      await api.deleteProduct(id)
      setProducts((list) => list.filter((p) => p.id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  const input = 'w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]'

  return (
    <div data-name="product-management">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">{t("Product Management")}</h1>
        <button onClick={openAdd} className="btn-primary">{t("Add New Product")}</button>
      </div>

      {error && <p role="alert" className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">{error}</p>}
      {loading && <p className="mb-4 text-gray-500">{t("Loading...")}</p>}

      <div className="overflow-hidden bg-white shadow-md rounded-xl">
        <table className="w-full">
          <thead className="bg-[var(--bg-light)]">
            <tr>
              <th className="px-6 py-3 text-sm font-semibold text-start">{t("Product Name")}</th>
              <th className="px-6 py-3 text-sm font-semibold text-start">{t("Category")}</th>
              <th className="px-6 py-3 text-sm font-semibold text-start">{t("Price")}</th>
              <th className="px-6 py-3 text-sm font-semibold text-start">{t("Stock")}</th>
              <th className="px-6 py-3 text-sm font-semibold text-start">{t("Actions")}</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t">
                <td className="px-6 py-4">{product.name}</td>
                <td className="px-6 py-4">{product.category}{product.subCategory ? ` / ${product.subCategory}` : ''}</td>
                <td className="px-6 py-4">{formatPrice(product.price)}</td>
                <td className="px-6 py-4">{product.stock}</td>
                <td className="px-6 py-4">
                  <button onClick={() => openEdit(product)} className="me-3 text-blue-600 hover:text-blue-800">{t("Edit")}</button>
                  <button onClick={() => handleDelete(product.id)} className="text-red-600 hover:text-red-800">{t("Delete")}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <form onSubmit={handleSave} className="w-full max-w-lg p-6 space-y-3 overflow-y-auto bg-white shadow-xl rounded-xl max-h-[90vh]">
            <h2 className="text-xl font-bold">{editing.id ? 'Edit Product' : 'Add New Product'}</h2>
            <input name="name" value={form.name} onChange={handleField} placeholder={t("Name")} required className={input} />
            <div className="grid grid-cols-2 gap-3">
              <input name="price" type="number" step="0.01" min="0" value={form.price} onChange={handleField} placeholder={t("Price")} required className={input} />
              <input name="stock" type="number" min="0" value={form.stock} onChange={handleField} placeholder={t("Stock")} required className={input} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select name="category" value={form.category} onChange={handleField} className={input}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
              <input name="subCategory" value={form.subCategory} onChange={handleField} placeholder={t("Subcategory (e.g. Shoes)")} className={input} />
            </div>
            <div className="space-y-2">
              <input name="image" value={form.image} onChange={handleField} placeholder={t("Image URL")} className={input} />
              <label className="flex items-center gap-3 text-sm">
                <span className="text-[var(--text-light)]">{t("or upload an image")}</span>
                <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={handleUpload} disabled={uploading} />
              </label>
              {uploading && <p className="text-sm text-gray-500">{t("Uploading...")}</p>}
              {form.image && <img src={form.image} alt="" className="object-cover w-20 h-20 rounded-lg" />}
            </div>
            <input name="sizes" value={form.sizes} onChange={handleField} placeholder={t("Sizes (comma separated)")} className={input} />
            <input name="colors" value={form.colors} onChange={handleField} placeholder={t("Colors (comma separated)")} className={input} />
            <textarea name="description" value={form.description} onChange={handleField} placeholder={t("Description")} rows={3} className={input} />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleField} /> {t("Featured on home page")}
            </label>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg hover:bg-gray-100">{t("Cancel")}</button>
              <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">{saving ? 'Saving...' : 'Save'}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default ProductManagement;
