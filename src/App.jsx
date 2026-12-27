import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import LibraryBackground from './components/LibraryBackground.jsx'
import Home from './pages/Home.jsx'
import Books from './pages/Books.jsx'
import BookDetails from './pages/BookDetails.jsx'
import Cart from './pages/Cart.jsx'
import Features from './pages/Features.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import NotFound from './pages/NotFound.jsx'
import ChangePassword from './pages/ChangePassword.jsx'
import Orders from './pages/Orders.jsx'
import Admin from './pages/Admin.jsx'
import Page from './components/Page.jsx'
import { useBooks, categorySlug } from './context/BooksContext.jsx'

export default function App() {
  const { books, categories, loading, error } = useBooks()

  // Pages that need the books wait until they arrive from the server
  const withBooks = (page) => {
    if (loading) return <Page title="Loading books..." />
    if (error) return <Page title="Something went wrong" subtitle={error} />
    return page
  }

  return (
    <div className="app">
      <LibraryBackground />
      <Navbar />
      <main className="main">
        <Routes>
          <Route path="/" element={withBooks(<Home />)} />
          <Route path="/books" element={withBooks(<Books key="all" startCategory="All" />)} />

          {/* One page for every category: /books/category/gothic */}
          {categories.map((c) => (
            <Route
              key={c}
              path={`/books/category/${categorySlug(c)}`}
              element={<Books key={c} startCategory={c} />}
            />
          ))}

          {/* One page for every book: /books/1, /books/2  */}
          {books.map((b) => (
            <Route key={b.id} path={`/books/${b.id}`} element={<BookDetails key={b.id} book={b} />} />
          ))}

          <Route path="/cart" element={withBooks(<Cart />)} />
          <Route path="/features" element={<Features />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/password" element={<ChangePassword />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/admin" element={withBooks(<Admin />)} />
          <Route path="*" element={withBooks(<NotFound />)} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
