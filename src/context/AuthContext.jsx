import { createContext, useContext, useState } from 'react'
import api from '../api.js'

const AuthContext = createContext(null)
const USER_KEY = 'pageturner-user'
const TOKEN_KEY = 'pageturner-token'

function loadUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY))
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser)

  // The server replies to login and signup with { token, user }
  const save = ({ token, user }) => {
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(USER_KEY, JSON.stringify(user))
    setUser(user)
  }

  const login = async (form) => save((await api.post('/login', form)).data)
  const signup = async (form) => save((await api.post('/signup', form)).data)

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
