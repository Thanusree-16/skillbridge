import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../api/client.js'
import { useAuth } from '../context/AuthContext.jsx'
import JobCard from '../components/JobCard.jsx'

function formatDate(value) {
  if (!value) return ''
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function JobDetail() {
  const { jobId } = useParams()
  const { user } = useAuth()

  const [job, setJob] = useState(null)
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')

    Promise.all([api.getClientJobs(user.email), api.getApplicationsForJob(jobId)])
      .then(([jobs, apps]) => {
        if (cancelled) return
        setJob((jobs || []).find((j) => j.id === jobId) || null)
        setApplications(apps || [])
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false))

    return () => {
      cancelled = true
    }
  }, [jobId, user.email])

  if (loading) return <div className="container loading-row">Loading job…</div>

  return (
    <div className="container form-page">
      <Link to="/client" className="btn btn-ghost btn-sm" style={{ marginBottom: 20 }}>
        ← Back to your jobs
      </Link>

      {error && <div className="form-error">{error}</div>}

      {job && (
        <div style={{ maxWidth: 460, marginBottom: 32 }}>
          <JobCard job={job} />
        </div>
      )}

      <div className="panel">
        <h2>Applicants</h2>
        <p className="panel-sub">
          {applications.length} {applications.length === 1 ? 'student has' : 'students have'}{' '}
          applied to this job.
        </p>

        {applications.length === 0 ? (
          <div className="empty-state">
            <h3>No applications yet</h3>
            <p>Once students apply, their pitch will show up here.</p>
          </div>
        ) : (
          <div>
            {applications.map((application) => (
              <div className="app-row" key={application.id}>
                <div className="app-row-main">
                  <strong>{application.freelancerId}</strong>
                  <p>{application.message}</p>
                </div>
                <div className="app-row-date">
                  <div>{application.status || 'PENDING'}</div>
                  <div>{formatDate(application.appliedDate)}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
