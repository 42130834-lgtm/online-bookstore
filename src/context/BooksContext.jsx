import { createContext, useContext, useEffect, useState } from 'react'
import api, { errorMessage } from '../api.js'

const BooksContext = createContext(null)

export const categorySlug = (category) => category.toLowerCase().split(' ').join('-')

// Loads the books from the database once and shares them with the whole site
export function BooksProvider({ children }) {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const reload = async () => {
    try {
      const res = await api.get('/books')
      setBooks(res.data)
      setError('')
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    reload()
  }, [])

  // Every category once, in alphabetical order
  const categories = [...new Set(books.map((b) => b.category))].sort((a, b) => a.localeCompare(b))

  return (
    <BooksContext.Provider value={{ books, categories, loading, error, reload }}>
      {children}
    </BooksContext.Provider>
  )
}

export const useBooks = () => useContext(BooksContext)
