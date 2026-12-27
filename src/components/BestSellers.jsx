import { useEffect, useState } from 'react'
import api, { errorMessage } from '../api.js'
import '../styles/Admin.css'

// The 5 books that sold the most copies
export default function BestSellers() {
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/bestsellers')
      .then((res) => setRows(res.data))
      .catch((err) => setError(errorMessage(err)))
  }, [])

  if (error) return <p className="error" role="alert">{error}</p>
  if (!rows) return <p>Loading best sellers...</p>
  if (rows.length === 0) return <div className="empty-box">No books sold yet.</div>

  return (
    <div className="table-box">
      <table>
        <thead>
          <tr><th>#</th><th>Book</th><th>Copies sold</th><th>Total sales</th></tr>
        </thead>
        <tbody>
          {rows.map((r, index) => (
            <tr key={r.id}>
              <td>{index + 1}</td>
              <td>{r.title}</td>
              <td>{r.sold}</td>
              <td>${r.revenue.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
