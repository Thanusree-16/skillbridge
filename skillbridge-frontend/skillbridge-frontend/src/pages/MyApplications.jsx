import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client.js'
import { useAuth } from '../context/AuthContext.jsx'

function formatDate(value) {
  if (!value) return ''
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function MyApplications() {
  const { user } = useAuth()
  const [applications, setApplications] = useState([])
  const [jobsById, setJobsById] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')

    // Applications only store a jobId, so pull the open jobs list too and
    // join them client-side to show a title/budget alongside each application.
    Promise.all([api.getApplicationsForStudent(user.email), api.getJobs()])
      .then(([apps, jobs]) => {
        if (cancelled) return
        setApplications(apps || [])
        const map = {}
        for (const job of jobs || []) map[job.id] = job
        setJobsById(map)
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false))

    return () => {
      cancelled = true
    }
  }, [user.email])

  return (
    <div className="container form-page">
      <div className="dash-header" style={{ padding: '0 0 8px' }}>
        <div>
          <h1>Your applications</h1>
          <p>Every job you've applied to, and where it stands.</p>
        </div>
        <Link to="/student" className="btn btn-student">
          Find more work
        </Link>
      </div>

      <div className="dash-body">
        {error && <div className="form-error">{error}</div>}

        {loading ? (
          <div className="loading-row">Loading your applications…</div>
        ) : applications.length === 0 ? (
          <div className="empty-state">
            <h3>No applications yet</h3>
            <p>Once you apply to a job, it'll show up here with its status.</p>
          </div>
        ) : (
          <div className="panel">
            {applications.map((application) => {
              const job = jobsById[application.jobId]
              return (
                <div className="app-row" key={application.id}>
                  <div className="app-row-main">
                    <strong>{job ? job.title : `Job ${application.jobId}`}</strong>
                    <p>{application.message}</p>
                    {job && (
                      <p style={{ marginTop: 4, fontSize: 12.5, color: 'var(--ink-faint)' }}>
                        {job.clientEmail} · ${Number(job.budget).toLocaleString()}
                      </p>
                    )}
                  </div>
                  <div className="app-row-date">
                    <div className={`tag ${(application.status || 'pending').toLowerCase()}`}>
                      {application.status || 'PENDING'}
                    </div>
                    <div style={{ marginTop: 6 }}>{formatDate(application.appliedDate)}</div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
