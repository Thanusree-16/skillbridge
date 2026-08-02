import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { api } from '../api/client.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const [searchParams] = useSearchParams()
  const justRegistered = searchParams.get('registered') === '1'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Shown only if this browser has no local record of the account's role
  // (e.g. first login after registering elsewhere). The backend's login
  // response doesn't include the role, so we ask once and remember it.
  const [needsProfile, setNeedsProfile] = useState(false)
  const [token, setToken] = useState('')
  const [fullName, setFullName] = useState('')
  const [role, setRole] = useState('STUDENT')

  const { lookupDirectory, rememberRegistration, startSession } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.login({ email, password })
      const known = lookupDirectory(email)

      if (known) {
        startSession({ email, token: res.token, fullName: known.fullName, role: known.role })
        navigate(known.role === 'CLIENT' ? '/client' : '/student')
      } else {
        setToken(res.token)
        setNeedsProfile(true)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function handleCompleteProfile(e) {
    e.preventDefault()
    rememberRegistration({ fullName, email, role })
    startSession({ email, token, fullName, role })
    navigate(role === 'CLIENT' ? '/client' : '/student')
  }

  if (needsProfile) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h1>One more thing</h1>
          <p className="auth-sub">
            We couldn't find a saved role for this account on this device. Confirm it so we can
            take you to the right dashboard.
          </p>

          <form onSubmit={handleCompleteProfile}>
            <div className="field">
              <label htmlFor="fullName">Full name</label>
              <input
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label>I am a</label>
              <div className="role-toggle">
                <button
                  type="button"
                  className={`role-option ${role === 'STUDENT' ? 'selected student' : ''}`}
                  onClick={() => setRole('STUDENT')}
                >
                  <strong>Student</strong>
                  <span>Looking for work</span>
                </button>
                <button
                  type="button"
                  className={`role-option ${role === 'CLIENT' ? 'selected client' : ''}`}
                  onClick={() => setRole('CLIENT')}
                >
                  <strong>Client</strong>
                  <span>Posting jobs</span>
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              Continue
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Welcome back</h1>
        <p className="auth-sub">Log in to manage your jobs, applications and profile.</p>

        {justRegistered && (
          <div className="form-success">Account created. Log in to continue.</div>
        )}
        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Logging in…' : 'Log in'}
          </button>
        </form>

        <p className="auth-switch">
          New to SkillBridge? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  )
}
