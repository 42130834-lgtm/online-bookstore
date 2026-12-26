import axios from 'axios'

// On your computer: localhost. Online: the link in VITE_API_URL.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
})

// Send the login token with every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('pageturner-token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// The message sent by the server, or a general one if the server is off
export const errorMessage = (err) =>
  err.response?.data?.error || 'Cannot reach the server. Please try again.'

export default api
