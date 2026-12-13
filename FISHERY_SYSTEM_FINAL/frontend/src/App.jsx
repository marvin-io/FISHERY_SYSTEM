import { Navigate, Route, Routes, NavLink, useNavigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Records from './pages/Records.jsx'
import RecordForm from './pages/RecordForm.jsx'
import ViewRecord from './pages/ViewRecord.jsx'
import Account from './pages/Account.jsx'
import { Bangka, IconUser, IconLogout, IconHome, IconList, IconPlus, IconSettings } from './components/Graphics.jsx'
import { SITE, ROLE_LABEL } from './config.js'

export const getUser = () => {
  try { return JSON.parse(localStorage.getItem('user')) } catch { return null }
}

function Protected({ children }) {
  return localStorage.getItem('token') ? children : <Navigate to="/login" replace />
}

function Layout({ children, bare = false }) {
  const navigate = useNavigate()
  const user = getUser()

  const logout = () => {
    localStorage.clear()
    navigate('/login')
  }

  const switchAccount = () => {
    localStorage.clear()
    navigate('/login')
  }


  return (
    <div className="app-shell">
      {/* Left sidebar */}
      <aside className="sidebar no-print">
        <div className="sidebar-head">
          <NavLink to="/" className="brand">
            <Bangka size={36} />
            <span>
              <span className="brand-name">{SITE.short}</span>
              <span className="brand-place">{SITE.place}</span>
            </span>
          </NavLink>
        </div>

        <nav className="sidebar-nav" aria-label="Main">
          <NavLink to="/" end>
            <IconHome size={18} /> Dashboard
          </NavLink>
          <NavLink to="/records/new">
            <IconPlus size={18} /> Add record
          </NavLink>
          <NavLink to="/records" end>
            <IconList size={18} /> Records
          </NavLink>
          <NavLink to="/account">
            <IconSettings size={18} /> My account
          </NavLink>
        </nav>

        <div className="sidebar-foot">
          <div className="sidebar-user">
            <div className="avatar"><IconUser size={20} /></div>
            <div className="info">
              <strong>{user?.username}</strong>
              <span>{ROLE_LABEL[user?.role] || user?.role}</span>
            </div>
          </div>
          <div className="sidebar-actions">
            <button className="btn btn-sm btn-outline-secondary" onClick={switchAccount} title="Switch to another account">
              Switch account
            </button>
            <button className="btn btn-sm btn-logout" onClick={logout}>
              <IconLogout size={16} /> Log out
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="main-area">
        {bare ? children : <main className="container page">{children}</main>}
        <footer className="site-foot no-print">
          <div className="container">
            <span>{SITE.name}</span>
            <span>{SITE.place}</span>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default function App() {
  const page = (el, bare = false) => <Protected><Layout bare={bare}>{el}</Layout></Protected>
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={page(<Dashboard />, true)} />
      <Route path="/records" element={page(<Records />)} />
      <Route path="/records/new" element={page(<RecordForm />)} />
      <Route path="/records/:id" element={page(<ViewRecord />)} />
      <Route path="/records/:id/edit" element={page(<RecordForm />)} />
      <Route path="/account" element={page(<Account />)} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}