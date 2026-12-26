import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './styles/App.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { BooksProvider } from './context/BooksContext.jsx'
import { CartProvider } from './context/CartContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename="/online-bookstore">
      <AuthProvider>
        <BooksProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </BooksProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
