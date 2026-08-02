import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client.js'
import { useAuth } from '../context/AuthContext.jsx'
import JobCard from '../components/JobCard.jsx'

export default function ClientDashboard() {
  const { user } = useAuth()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    api
      .getClientJobs(user.email)
      .then((data) => {
        if (!cancelled) setJobs(data || [])
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
  }, [user.email])

  return (
    <div className="container">
      <div className="dash-header">
        <div>
          <h1>Your jobs</h1>
          <p>Everything you've posted, and who's applying.</p>
        </div>
        <Link to="/client/post" className="btn btn-client">
          Post a new job
        </Link>
      </div>

      <div className="dash-body">
        {error && <div className="form-error">{error}</div>}

        {loading ? (
          <div className="loading-row">Loading your jobs…</div>
        ) : jobs.length === 0 ? (
          <div className="empty-state">
            <h3>No jobs posted yet</h3>
            <p>Post your first job and students on SkillBridge will start applying.</p>
          </div>
        ) : (
          <div className="job-grid">
            {jobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                actions={
                  <Link to={`/client/jobs/${job.id}`} className="btn btn-ghost btn-sm btn-block">
                    View applicants
                  </Link>
                }
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
