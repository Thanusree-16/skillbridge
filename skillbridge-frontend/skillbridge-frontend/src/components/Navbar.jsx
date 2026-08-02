import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import BridgeMotif from './BridgeMotif.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <BridgeMotif variant="mark" />
          SkillBridge
        </Link>

        <nav className="nav-links">
          {user ? (
            <>
              <span className={`nav-pill role-${user.role === 'CLIENT' ? 'client' : 'student'}`}>
                {user.fullName} · {user.role === 'CLIENT' ? 'Client' : 'Student'}
              </span>
              <Link
                to={user.role === 'CLIENT' ? '/client' : '/student'}
                className="btn btn-ghost btn-sm"
              >
                Dashboard
              </Link>
              {user.role === 'STUDENT' && (
                <Link to="/student/applications" className="btn btn-ghost btn-sm">
                  My applications
                </Link>
              )}
              <Link to="/profile" className="btn btn-ghost btn-sm">
                Profile
              </Link>
              <button className="btn btn-outline btn-sm" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">
                Log in
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Get started
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
