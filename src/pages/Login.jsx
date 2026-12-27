import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { errorMessage } from '../api.js'
import Page from '../components/Page.jsx'
import PasswordInput from '../components/PasswordInput.jsx'
import '../styles/Forms.css'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const { state } = useLocation() // { from: '/cart' } when we come from the cart
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSending(true)
    try {
      await login(form)
      navigate(state?.from || '/')
    } catch (err) {
      setError(errorMessage(err))
      setSending(false)
    }
  }

  return (
    <Page title="Log in">
      <form className="form-card" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required
            value={form.email} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <PasswordInput id="password" name="password" autoComplete="current-password" required
            value={form.password} onChange={handleChange} />
        </div>
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" className="btn btn-lg btn-accent btn-full" disabled={sending}>
          {sending ? 'Logging in...' : 'Log in'}
        </button>
        <p>Forgot your password? <Link to="/contact">Contact us</Link> and we will give you a new one.</p>
        <p>No account yet? <Link to="/signup" state={state}>Sign up</Link></p>
      </form>
    </Page>
  )
}
