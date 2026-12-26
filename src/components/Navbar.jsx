import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import AuthLinks from './AuthLinks.jsx'
import '../styles/Navbar.css'

const links = [
  { to: '/', label: 'Home' },
  { to: '/books', label: 'Books' },
  { to: '/features', label: 'Features' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

// The admin manages the shop, so the pages made for customers are hidden
const adminLinks = links.filter((link) => link.to === '/' || link.to === '/books')

export default function Navbar() {
  const [openLinks, setOpenLinks] = useState(false)
  const { count } = useCart()
  const { user } = useAuth()

  const toggleNavbar = () => setOpenLinks(!openLinks)
  const close = () => setOpenLinks(false)

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={close}>
          <span className="logo-icon" aria-hidden="true">📖</span>
          <span className="logo-text">Page<span>Turner</span></span>
        </Link>

        <button
          className="menu-btn"
          type="button"
          aria-label="Open menu"
          aria-expanded={openLinks}
          onClick={toggleNavbar}
        >
          {openLinks ? '✕' : '☰'}
        </button>

        <div className={openLinks ? 'nav-links open' : 'nav-links'}>
          {(user?.role === 'admin' ? adminLinks : links).map((link) => (
            <Link key={link.to} to={link.to} onClick={close}>
              {link.label}
            </Link>
          ))}
          <div className="auth-links" onClick={close}>
         <AuthLinks />
         </div>
          <Link to="/cart" className="cart-link" onClick={close}>
            🛒 Cart <span className="cart-count">{count}</span>
          </Link>
        </div>
      </div>
    </nav>
  )
}
