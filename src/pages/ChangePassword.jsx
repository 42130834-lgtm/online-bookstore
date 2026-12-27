import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import api, { errorMessage } from '../api.js'
import Page from '../components/Page.jsx'
import PasswordInput from '../components/PasswordInput.jsx'
import '../styles/Forms.css'

const EMPTY = { current: '', password: '', confirm: '' }

export default function ChangePassword() {
  const { user } = useAuth()
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [sending, setSending] = useState(false)

  if (!user) return <Navigate to="/login" state={{ from: '/password' }} replace />

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setDone(false)
    if (form.password !== form.confirm) {
      setError('The two new passwords are not the same.')
      return
    }
    setSending(true)
    try {
      await api.put('/password', { current: form.current, password: form.password })
      setDone(true)
      setForm(EMPTY)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setSending(false)
    }
  }

  return (
    <Page title="Change password" subtitle={user.email}>
      <form className="form-card" onSubmit={handleSubmit}>
        {done && <div className="alert-success" role="status">Your password was changed.</div>}
        <div className="field">
          <label htmlFor="current">Current password</label>
          <PasswordInput id="current" name="current" autoComplete="current-password" required
            value={form.current} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="password">New password (at least 6 characters)</label>
          <PasswordInput id="password" name="password" autoComplete="new-password" minLength={6} required
            value={form.password} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="confirm">Confirm new password</label>
          <PasswordInput id="confirm" name="confirm" autoComplete="new-password" required
            value={form.confirm} onChange={handleChange} />
        </div>
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" className="btn btn-lg btn-accent btn-full" disabled={sending}>
          {sending ? 'Saving...' : 'Change password'}
        </button>
      </form>
    </Page>
  )
}
