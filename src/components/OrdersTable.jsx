import { useEffect, useState } from 'react'
import api, { errorMessage } from '../api.js'
import '../styles/Admin.css'

// The server decides what to send: all orders to an admin, only their own to a customer
export default function OrdersTable({ showCustomer = false }) {
  const [orders, setOrders] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/orders')
      .then((res) => setOrders(res.data))
      .catch((err) => setError(errorMessage(err)))
  }, [])

  if (error) return <p className="error" role="alert">{error}</p>
  if (!orders) return <p>Loading orders...</p>
  if (orders.length === 0) return <div className="empty-box">No orders yet.</div>

  return (
    <div className="table-box">
      <table>
        <thead>
          <tr>
            <th>Order</th>
            {showCustomer && <th>Customer</th>}
            <th>Date</th>
            <th>Books</th>
            <th>Address</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>#{o.id}</td>
              {showCustomer && <td>{o.customer}</td>}
              <td>{new Date(o.created_at).toLocaleDateString('en-GB')}</td>
              <td>{o.items}</td>
              <td>{o.address}</td>
              <td>${o.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
