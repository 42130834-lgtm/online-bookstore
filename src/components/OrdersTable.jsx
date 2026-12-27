import { useEffect, useState } from 'react'
import api, { errorMessage } from '../api.js'
import '../styles/Admin.css'

// isAdmin adds the customer's name and the Delete button.
// The server decides what to send: all orders to an admin, only their own to a customer
export default function OrdersTable({ isAdmin = false, onDelete }) {
  const [orders, setOrders] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/orders')
      .then((res) => setOrders(res.data))
      .catch((err) => setError(errorMessage(err)))
  }, [])

  const handleDelete = async (o) => {
    if (!window.confirm(`Delete order #${o.id} of ${o.customer}? This cannot be undone.`)) return
    setError('')
    try {
      await api.delete(`/orders/${o.id}`)
      setOrders(orders.filter((x) => x.id !== o.id))
      onDelete?.() // lets the admin page refresh the stock and the best sellers
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  if (error) return <p className="error" role="alert">{error}</p>
  if (!orders) return <p>Loading orders...</p>
  if (orders.length === 0) return <div className="empty-box">No orders yet.</div>

  return (
    <div className="table-box">
      <table>
        <thead>
          <tr>
            <th>Order</th>
            {isAdmin && <th>Customer</th>}
            <th>Date</th>
            <th>Books</th>
            <th>Address</th>
            <th>Total</th>
            {isAdmin && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>#{o.id}</td>
              {isAdmin && <td>{o.customer}</td>}
              <td>{new Date(o.created_at).toLocaleDateString('en-GB')}</td>
              <td>{o.items}</td>
              <td>{o.address}</td>
              <td>${o.total.toFixed(2)}</td>
              {isAdmin && (
                <td>
                  <button type="button" className="btn btn-sm btn-delete" aria-label={`Delete order ${o.id}`} onClick={() => handleDelete(o)}>Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
