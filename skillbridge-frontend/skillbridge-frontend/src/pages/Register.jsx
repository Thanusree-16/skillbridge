import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { api } from '../api/client.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const [searchParams] = useSearchParams()
  const initialRole = searchParams.get('role') === 'CLIENT' ? 'CLIENT' : 'STUDENT'

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState(initialRole)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { rememberRegistration } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api.register({ fullName, email, password, role })
      rememberRegistration({ fullName, email, role })
      navigate('/login?registered=1')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Create your account</h1>
        <p className="auth-sub">Join as a client posting work, or a student looking for it.</p>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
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

          <div className="field">
            <label htmlFor="fullName">Full name</label>
            <input
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              placeholder="Jordan Rivera"
            />
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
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
              placeholder="At least 6 characters"
            />
          </div>

          <button
            type="submit"
            className={`btn btn-block ${role === 'CLIENT' ? 'btn-client' : 'btn-student'}`}
            disabled={loading}
          >
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  )
}
