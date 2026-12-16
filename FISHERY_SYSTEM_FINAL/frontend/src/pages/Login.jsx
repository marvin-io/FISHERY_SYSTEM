
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api.js'
import PhotoCollage from '../components/PhotoCollage.jsx'
import { Bangka, Waves, IconEye, IconEyeOff } from '../components/Graphics.jsx'
import { SITE } from '../config.js'

export default function Login() {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({
    username: '',
    password: '',
    fullName: '',
    confirm: ''
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Separate visibility states
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const navigate = useNavigate()

  const set = (k) => (e) =>
    setForm({ ...form, [k]: e.target.value })

  const switchMode = (next) => {
    setMode(next)
    setError('')
    setShowPassword(false)
    setShowConfirm(false)
    setForm({
      username: '',
      password: '',
      fullName: '',
      confirm: ''
    })
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (mode === 'register') {
        if (form.password !== form.confirm) {
          setError('Password and confirmation do not match.')
          setLoading(false)
          return
        }

        const { data } = await api.post('/auth/register', {
          username: form.username,
          password: form.password,
          fullName: form.fullName,
        })

        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify({
          username: data.username,
          fullName: data.fullName,
          role: data.role,
        }))

        navigate('/')
      } else {
        const { data } = await api.post('/auth/login', {
          username: form.username,
          password: form.password,
        })

        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify({
          username: data.username,
          fullName: data.fullName,
          role: data.role,
        }))

        navigate('/')
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Cannot reach the server. Start the backend, then try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login">

      <section className="login-art" aria-label={SITE.place}>
        <div className="sun" />
        <div className="reflect" />

        <div className="brandmark">
          <Bangka size={34} /> {SITE.short}
        </div>

        <h1>Every fisher, boat and permit in one place.</h1>
        <p className="place">{SITE.place}</p>

        <div className="collage-wrap">
          <PhotoCollage />
        </div>

        <Waves className="waves-a" fill="#0a5f73" />
        <Waves className="waves-b" fill="#f2f7f6" />
      </section>

      <div className="login-band">
        <div className="sun" />

        <div className="brandmark">
          <Bangka size={34} /> {SITE.short}
        </div>

        <p className="place">{SITE.place}</p>
        <Waves className="waves-m" fill="#f2f7f6" />
      </div>

      <section className="login-form-side">
        <div className="login-card">

          <h2>
            {mode === 'login' ? 'Log in' : 'Create account'}
          </h2>

          <p className="lead">
            {mode === 'login'
              ? 'Use the account given to you by the fishery office.'
              : 'Register a new staff account. You can change details later under My account.'}
          </p>

          {error && (
            <div className="alert alert-danger py-2" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={submit}>

            {/* FULL NAME - REGISTER ONLY */}
            {mode === 'register' && (
              <div className="mb-3">
                <label className="form-label" htmlFor="fullName">
                  Full name
                </label>

                <input
                  id="fullName"
                  className="form-control"
                  value={form.fullName}
                  required
                  autoComplete="name"
                  onChange={set('fullName')}
                />
              </div>
            )}

            {/* USERNAME */}
            <div className="mb-3">
              <label className="form-label" htmlFor="username">
                Username
              </label>

              <input
                id="username"
                className="form-control"
                value={form.username}
                autoFocus
                required
                autoComplete="username"
                onChange={set('username')}
              />
            </div>

            {/* PASSWORD */}
            <div className="mb-3">
              <label className="form-label" htmlFor="password">
                Password
              </label>

              <div className="password-field">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-control"
                  value={form.password}
                  required
                  autoComplete={
                    mode === 'login'
                      ? 'current-password'
                      : 'new-password'
                  }
                  onChange={set('password')}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(v => !v)}
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                  title={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                >
                  {showPassword
                    ? <IconEye size={18} />
                    : <IconEyeOff size={18} />}
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD - REGISTER ONLY */}
            {mode === 'register' && (
              <div className="mb-4">
                <label className="form-label" htmlFor="confirm">
                  Confirm password
                </label>

                <div className="password-field">
                  <input
                    id="confirm"
                    type={showConfirm ? 'text' : 'password'}
                    className="form-control"
                    value={form.confirm}
                    required
                    autoComplete="new-password"
                    onChange={set('confirm')}
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirm(v => !v)}
                    aria-label={
                      showConfirm
                        ? 'Hide confirm password'
                        : 'Show confirm password'
                    }
                    title={
                      showConfirm
                        ? 'Hide confirm password'
                        : 'Show confirm password'
                    }
                  >
                    {showConfirm
                      ? <IconEye size={18} />
                      : <IconEyeOff size={18} />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'login' && <div className="mb-4" />}

            {/* SUBMIT BUTTON */}
            <button
              className="btn btn-primary"
              disabled={loading}
            >
              {loading
                ? (mode === 'login'
                    ? 'Logging in...'
                    : 'Creating account...')
                : (mode === 'login'
                    ? 'Log in'
                    : 'Create account')}
            </button>

          </form>

          {/* SWITCH LOGIN / REGISTER */}
          <div className="auth-toggle">
            {mode === 'login' ? (
              <p>
                No account yet?{' '}
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => switchMode('register')}
                >
                  Create account
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => switchMode('login')}
                >
                  Log in
                </button>
              </p>
            )}
          </div>

        </div>
      </section>

    </div>
  )
}
