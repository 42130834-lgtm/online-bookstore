import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Used inside Navbar.jsx
export default function AuthLinks() {
  const { user, logout } = useAuth()

  if (user) {
    return (
      <>
        {user.role === 'admin'
          ? <Link to="/admin">Admin</Link>
          : <Link to="/orders">My orders</Link>}
        <span>Hi, {user.name.split(' ')[0]}</span>
        <button type="button" className="btn btn-sm" onClick={logout}>Log out</button>
      </>
    )
  }
  return (
    <>
      <Link to="/login">Log in</Link>
      <Link to="/signup">Sign up</Link>
    </>
  )
}
