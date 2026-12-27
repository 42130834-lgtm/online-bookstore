import { useEffect, useState } from 'react'
import api, { errorMessage } from '../api.js'
import PasswordInput from './PasswordInput.jsx'
import '../styles/Admin.css'

// All the accounts. The admin can set a new password for a customer who forgot theirs.
export default function UsersTable() {
  const [users, setUsers] = useState(null)
  const [selected, setSelected] = useState(null) // the customer whose password we change
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState('')

  useEffect(() => {
    api.get('/users')
      .then((res) => setUsers(res.data))
      .catch((err) => setError(errorMessage(err)))
  }, [])

  const openForm = (u) => {
    setSelected(u)
    setPassword('')
    setError('')
    setDone('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await api.put(`/users/${selected.id}/password`, { password })
      setDone(`The password of ${selected.email} was changed.`)
      setSelected(null)
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  const handleDelete = async (u) => {
    if (!window.confirm(`Delete the account of ${u.email}? This cannot be undone.`)) return
    setSelected(null)
    setError('')
    setDone('')
    try {
      await api.delete(`/users/${u.id}`)
      setUsers(users.filter((x) => x.id !== u.id))
      setDone(`The account of ${u.email} was deleted.`)
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  if (!users) return error ? <p className="error" role="alert">{error}</p> : <p>Loading users...</p>

  return (
    <>
      {done && <div className="alert-success reset-box" role="status">{done}</div>}
      {error && !selected && <p className="error admin-error" role="alert">{error}</p>}
      {selected && (
        <form key={selected.id} className="form-card admin-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="new-password">New password for {selected.email} (at least 6 characters)</label>
            <PasswordInput id="new-password" autoComplete="new-password" minLength={6} required autoFocus
              value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          {error && <p className="error" role="alert">{error}</p>}
          <div className="admin-actions">
            <button type="submit" className="btn btn-accent">Save</button>
            <button type="button" className="btn btn-outline" onClick={() => setSelected(null)}>Cancel</button>
          </div>
        </form>
      )}
      <div className="table-box">
        <table>
          <thead>
            <tr><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  {u.role === 'customer' && (
                    <div className="admin-actions">
                      <button type="button" className="btn btn-sm btn-outline" aria-label={`Reset the password of ${u.email}`} onClick={() => openForm(u)}>Reset password</button>
                      <button type="button" className="btn btn-sm btn-delete" aria-label={`Delete ${u.email}`} onClick={() => handleDelete(u)}>Delete</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
