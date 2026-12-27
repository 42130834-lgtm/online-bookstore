import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useBooks } from '../context/BooksContext.jsx'
import api, { errorMessage } from '../api.js'
import BookCover from '../components/BookCover.jsx'
import Page from '../components/Page.jsx'
import '../styles/Cart.css'
import '../styles/Forms.css'

export default function Cart() {
  const { items, setQty, remove, clear, total, count } = useCart()
  const { user, logout } = useAuth()
  const { reload } = useBooks()
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [orderNo, setOrderNo] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (address.trim().length < 5) {
      setError('Please enter your delivery address.')
      return
    }
    setError('')
    setSending(true)
    try {
      // Send only ids and quantities: the server takes the prices from the database
      const res = await api.post('/orders', {
        address,
        items: items.map(({ id, qty }) => ({ id, qty })),
      })
      setOrderNo(res.data.id)
      clear()
    } catch (err) {
      setError(errorMessage(err))
      if (err.response?.status === 401) logout() // the login has expired
    } finally {
      setSending(false)
      reload() // the stock has changed
    }
  }

  if (orderNo) {
    return (
      <Page>
        <div className="message-box">
          <span className="message-icon" aria-hidden="true">🎉</span>
          <h1>Thank you for your order!</h1>
          <p>Your order number is <strong>#{orderNo}</strong>.</p>
          <Link to="/books" className="btn btn-accent">Continue shopping</Link>
        </div>
      </Page>
    )
  }

  if (items.length === 0) {
    return (
      <Page>
        <div className="message-box">
          <span className="message-icon" aria-hidden="true">🛒</span>
          <h1>Your cart is empty</h1>
          <p>Add a few books and they will show up here.</p>
          <Link to="/books" className="btn btn-accent">Browse books</Link>
        </div>
      </Page>
    )
  }

  return (
    <Page title="Your cart" subtitle={`${count} ${count === 1 ? 'item' : 'items'} in your cart`}>
      <div className="cart-layout">
        <div className="cart-box">
          {items.map(({ book, qty }) => (
            <div className="cart-row" key={book.id}>
              <BookCover book={book} size="sm" />
              <div className="cart-info">
                <Link to={`/books/${book.id}`} className="cart-title">{book.title}</Link>
                <span className="cart-author">{book.author}</span>
                <span className="cart-each">${book.price.toFixed(2)} each</span>
                {qty > book.stock && <span className="error">{book.stock === 0 ? 'Out of stock' : `Only ${book.stock} left`}</span>}
              </div>
              <div className="qty">
                <button type="button" aria-label={`Decrease quantity of ${book.title}`} onClick={() => setQty(book.id, qty - 1)}>−</button>
                <span aria-live="polite">{qty}</span>
                <button type="button" aria-label={`Increase quantity of ${book.title}`} onClick={() => setQty(book.id, qty + 1)} disabled={qty >= book.stock}>+</button>
              </div>
              <strong className="cart-line">${(book.price * qty).toFixed(2)}</strong>
              <button
                type="button"
                className="remove-btn"
                aria-label={`Remove ${book.title}`}
                onClick={() => remove(book.id)}
              >
                ✕
              </button>
            </div>
          ))}
          <div className="cart-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        {user ? (
          <form className="form-card" onSubmit={handleSubmit} noValidate>
            <h2>Checkout</h2>
            <p>Ordering as <strong>{user.name}</strong></p>
            <div className="field">
              <label htmlFor="address">Delivery address</label>
              <input id="address" name="address" type="text" autoComplete="street-address"
                value={address} onChange={(e) => setAddress(e.target.value)}
                className={error ? 'invalid' : ''} />
              {error && <span className="error" role="alert">{error}</span>}
            </div>
            <button type="submit" className="btn btn-lg btn-accent btn-full" disabled={sending}>
              {sending ? 'Placing order...' : `Place order · $${total.toFixed(2)}`}
            </button>
          </form>
        ) : (
          <div className="form-card">
            <h2>Checkout</h2>
            <p>Please log in to place your order. Your cart will stay as it is.</p>
            <Link to="/login" state={{ from: '/cart' }} className="btn btn-lg btn-accent btn-full">Log in</Link>
            <p>New here? <Link to="/signup" state={{ from: '/cart' }}>Sign up</Link></p>
          </div>
        )}
      </div>
    </Page>
  )
}
