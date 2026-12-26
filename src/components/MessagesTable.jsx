import { useEffect, useState } from 'react'
import api, { errorMessage } from '../api.js'
import '../styles/Admin.css'

// The messages sent from the Contact page. Only an admin can load them.
export default function MessagesTable() {
  const [messages, setMessages] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/messages')
      .then((res) => setMessages(res.data))
      .catch((err) => setError(errorMessage(err)))
  }, [])

  const handleDelete = async (m) => {
    if (!window.confirm(`Delete the message from ${m.name}?`)) return
    setError('')
    try {
      await api.delete(`/messages/${m.id}`)
      setMessages(messages.filter((x) => x.id !== m.id))
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  if (!messages) return error ? <p className="error" role="alert">{error}</p> : <p>Loading messages...</p>
  if (messages.length === 0) return <div className="empty-box">No messages yet.</div>

  return (
    <>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="table-box">
        <table>
          <thead>
            <tr><th>Date</th><th>From</th><th>Subject</th><th>Message</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {messages.map((m) => (
              <tr key={m.id}>
                <td>{new Date(m.created_at).toLocaleDateString('en-GB')}</td>
                <td>{m.name}<br /><a href={`mailto:${m.email}`}>{m.email}</a></td>
                <td>{m.subject || '-'}</td>
                <td className="message-text">{m.message}</td>
                <td>
                  <button type="button" className="btn btn-sm btn-delete" aria-label={`Delete the message from ${m.name}`} onClick={() => handleDelete(m)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
