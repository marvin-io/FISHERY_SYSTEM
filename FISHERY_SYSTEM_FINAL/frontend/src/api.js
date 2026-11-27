import axios from 'axios'

const api = axios.create({ baseURL: 'http://localhost:8080/api' })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    // expired / invalid token -> back to login (but never for auth endpoints)
    const url = err.config?.url || ''
    const isAuth = url.includes('/auth/login') || url.includes('/auth/register')
    if (err.response?.status === 401 && !isAuth) {
      localStorage.clear()
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export default api
