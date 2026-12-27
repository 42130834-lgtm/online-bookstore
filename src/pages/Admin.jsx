import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useBooks } from '../context/BooksContext.jsx'
import api, { errorMessage } from '../api.js'
import BestSellers from '../components/BestSellers.jsx'
import BookCover from '../components/BookCover.jsx'
import MessagesTable from '../components/MessagesTable.jsx'
import OrdersTable from '../components/OrdersTable.jsx'
import UsersTable from '../components/UsersTable.jsx'
import Page from '../components/Page.jsx'
import '../styles/Forms.css'
import '../styles/Admin.css'

const EMPTY = { title: '', author: '', category: '', year: '', price: '', stock: 10, description: '' }
const LOW_STOCK = 3 // from here down, the admin should order more copies

export default function Admin() {
  const { user } = useAuth()
  const { books, categories, reload } = useBooks()
  const [form, setForm] = useState(EMPTY)
  const [file, setFile] = useState(null) // the chosen photo
  const [editId, setEditId] = useState(null) // null = add a new book
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')
  const [refresh, setRefresh] = useState(0) // a new key loads the best sellers again

  // This only hides the page. The real protection is requireAdmin in the backend.
  if (!user) return <Navigate to="/login" state={{ from: '/admin' }} replace />
  if (user.role !== 'admin') return <Page title="Admins only" subtitle="Your account cannot open this page." />

  const openForm = (id, values) => {
    setEditId(id)
    setForm(values)
    setFile(null)
    setError('')
    setShowForm(true)
    window.scrollTo(0, 0)
  }

  const handleEdit = (b) =>
    openForm(b.id, {
      title: b.title,
      author: b.author,
      category: b.category,
      year: b.year || '',
      price: b.price,
      stock: b.stock,
      description: b.description || '',
    })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    // A photo cannot be sent as JSON, so everything goes in a FormData
    const data = new FormData()
    Object.entries(form).forEach(([name, value]) => data.append(name, value))
    if (file) data.append('image', file)
    try {
      if (editId === null) await api.post('/books', data)
      else await api.put(`/books/${editId}`, data)
      setShowForm(false)
      await reload()
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  const handleDelete = async (b) => {
    if (!window.confirm(`Delete "${b.title}"?`)) return
    setError('')
    try {
      await api.delete(`/books/${b.id}`)
      await reload()
    } catch (err) {
      setError(errorMessage(err))
      window.scrollTo(0, 0)
    }
  }

  return (
    <Page title="Admin dashboard" subtitle="Manage the books and see the orders, messages and users.">
      {error && <p className="error admin-error" role="alert">{error}</p>}

      {showForm && (
        <form key={editId ?? 'new'} className="form-card admin-form" onSubmit={handleSubmit}>
          <h2>{editId === null ? 'Add a book' : 'Edit book'}</h2>
          <div className="admin-fields">
            <div className="field">
              <label htmlFor="title">Title</label>
              <input id="title" name="title" type="text" maxLength={150} required value={form.title} onChange={handleChange} />
            </div>
            <div className="field">
              <label htmlFor="author">Author</label>
              <input id="author" name="author" type="text" maxLength={100} required value={form.author} onChange={handleChange} />
            </div>
            <div className="field">
              <label htmlFor="category">Category</label>
              <input id="category" name="category" type="text" maxLength={50} list="categories" required value={form.category} onChange={handleChange} />
              <datalist id="categories">
                {categories.map((c) => <option key={c} value={c} />)}
              </datalist>
            </div>
            <div className="field">
              <label htmlFor="year">Year</label>
              <input id="year" name="year" type="text" maxLength={30} value={form.year} onChange={handleChange} />
            </div>
            <div className="field">
              <label htmlFor="price">Price ($)</label>
              <input id="price" name="price" type="number" min="0.01" step="0.01" required value={form.price} onChange={handleChange} />
            </div>
            <div className="field">
              <label htmlFor="stock">Stock (copies)</label>
              <input id="stock" name="stock" type="number" min="0" step="1" required value={form.stock} onChange={handleChange} />
            </div>
            <div className="field">
              <label htmlFor="image">Photo (JPG, PNG or WEBP, up to 2 MB)</label>
              <input id="image" name="image" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files[0] || null)} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" rows={3} value={form.description} onChange={handleChange} />
          </div>
          <div className="admin-actions">
            <button type="submit" className="btn btn-accent">Save</button>
            <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="section-head">
        <h2>Best sellers</h2>
      </div>
      <BestSellers key={refresh} />

      <div className="section-head admin-orders">
        <h2>Books ({books.length})</h2>
        <button type="button" className="btn btn-accent" onClick={() => openForm(null, EMPTY)}>Add a book</button>
      </div>
      <div className="table-box">
        <table>
          <thead>
            <tr><th>Photo</th><th>Title</th><th>Author</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {books.map((b) => (
              <tr key={b.id}>
                <td><BookCover key={b.image} book={b} size="sm" /></td>
                <td>{b.title}</td>
                <td>{b.author}</td>
                <td>{b.category}</td>
                <td>${b.price.toFixed(2)}</td>
                <td>
                  {b.stock}
                  {b.stock <= LOW_STOCK && <span className="low-stock">{b.stock === 0 ? 'Out of stock' : 'Low stock'}</span>}
                </td>
                <td>
                  <div className="admin-actions">
                    <button type="button" className="btn btn-sm btn-outline" aria-label={`Edit ${b.title}`} onClick={() => handleEdit(b)}>Edit</button>
                    <button type="button" className="btn btn-sm btn-delete" aria-label={`Delete ${b.title}`} onClick={() => handleDelete(b)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="section-head admin-orders">
        <h2>Orders</h2>
      </div>
      <OrdersTable isAdmin onDelete={() => { setRefresh(refresh + 1); reload() }} />

      <div className="section-head admin-orders">
        <h2>Messages</h2>
      </div>
      <MessagesTable />

      <div className="section-head admin-orders">
        <h2>Users</h2>
      </div>
      <UsersTable />
    </Page>
  )
}
