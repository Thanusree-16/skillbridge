import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Landing from './pages/Landing.jsx'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'
import ClientDashboard from './pages/ClientDashboard.jsx'
import StudentDashboard from './pages/StudentDashboard.jsx'
import MyApplications from './pages/MyApplications.jsx'
import PostJob from './pages/PostJob.jsx'
import JobDetail from './pages/JobDetail.jsx'
import Profile from './pages/Profile.jsx'

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/client"
            element={
              <ProtectedRoute role="CLIENT">
                <ClientDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/client/post"
            element={
              <ProtectedRoute role="CLIENT">
                <PostJob />
              </ProtectedRoute>
            }
          />
          <Route
            path="/client/jobs/:jobId"
            element={
              <ProtectedRoute role="CLIENT">
                <JobDetail />
              </ProtectedRoute>
            }
          />

          <Route
            path="/student"
            element={
              <ProtectedRoute role="STUDENT">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/applications"
            element={
              <ProtectedRoute role="STUDENT">
                <MyApplications />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <span>SkillBridge — built to connect students with real work.</span>
          <span>Backend: localhost:8080</span>
        </div>
      </footer>
    </div>
  )
}
