import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { errorMessage } from '../api.js'
import Page from '../components/Page.jsx'
import PasswordInput from '../components/PasswordInput.jsx'
import '../styles/Forms.css'

export default function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const { state } = useLocation() // { from: '/cart' } when we come from the cart
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) {
      setError('The two passwords are not the same.')
      return
    }
    setSending(true)
    try {
      await signup({ name: form.name, email: form.email, password: form.password })
      navigate(state?.from || '/')
    } catch (err) {
      setError(errorMessage(err))
      setSending(false)
    }
  }

  return (
    <Page title="Create an account">
      <form className="form-card" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" type="text" autoComplete="name" required
            value={form.name} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required
            value={form.email} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="password">Password (at least 6 characters)</label>
          <PasswordInput id="password" name="password" autoComplete="new-password" minLength={6} required
            value={form.password} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="confirm">Confirm password</label>
          <PasswordInput id="confirm" name="confirm" autoComplete="new-password" required
            value={form.confirm} onChange={handleChange} />
        </div>
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" className="btn btn-lg btn-accent btn-full" disabled={sending}>
          {sending ? 'Creating account...' : 'Sign up'}
        </button>
        <p>Already have an account? <Link to="/login" state={state}>Log in</Link></p>
      </form>
    </Page>
  )
}
