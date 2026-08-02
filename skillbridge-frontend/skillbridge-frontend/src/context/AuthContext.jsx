import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

const SESSION_KEY = 'skillbridge_session'
const DIRECTORY_KEY = 'skillbridge_directory'

// The backend's login response only returns a token + message, with no
// user id or role attached. To keep the app usable end to end, we keep a
// small local directory (email -> {fullName, role}) written at register
// time, and use the account's email as its stable id for jobs, profiles
// and applications. See README for details on this workaround.
function readDirectory() {
  try {
    return JSON.parse(localStorage.getItem(DIRECTORY_KEY)) || {}
  } catch {
    return {}
  }
}

function writeDirectoryEntry(email, entry) {
  const dir = readDirectory()
  dir[email.toLowerCase()] = entry
  localStorage.setItem(DIRECTORY_KEY, JSON.stringify(dir))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY))
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(SESSION_KEY)
    }
  }, [user])

  function rememberRegistration({ fullName, email, role }) {
    writeDirectoryEntry(email, { fullName, role })
  }

  function lookupDirectory(email) {
    return readDirectory()[email.toLowerCase()] || null
  }

  function startSession({ email, token, fullName, role }) {
    setUser({ email, token, fullName, role })
  }

  function logout() {
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{ user, rememberRegistration, lookupDirectory, startSession, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
