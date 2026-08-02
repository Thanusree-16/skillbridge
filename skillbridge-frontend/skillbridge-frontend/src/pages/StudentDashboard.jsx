import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client.js'
import { useAuth } from '../context/AuthContext.jsx'
import JobCard from '../components/JobCard.jsx'

export default function StudentDashboard() {
  const { user } = useAuth()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [openJobId, setOpenJobId] = useState(null)
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [appliedIds, setAppliedIds] = useState(new Set())

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    Promise.all([api.getJobs(), api.getApplicationsForStudent(user.email)])
      .then(([jobData, applications]) => {
        if (cancelled) return
        setJobs(jobData || [])
        setAppliedIds(new Set((applications || []).map((a) => a.jobId)))
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
  }, [user.email])

  const visibleJobs = useMemo(() => {
    const openJobs = jobs.filter((job) => (job.status || 'OPEN') === 'OPEN')
    if (!query.trim()) return openJobs
    const q = query.toLowerCase()
    return openJobs.filter(
      (job) =>
        job.title?.toLowerCase().includes(q) ||
        job.requiredSkills?.some((s) => s.toLowerCase().includes(q))
    )
  }, [jobs, query])

  async function handleApply(jobId) {
    setSubmitting(true)
    setError('')
    try {
      await api.applyToJob({ jobId, freelancerId: user.email, message })
      setAppliedIds((prev) => new Set(prev).add(jobId))
      setOpenJobId(null)
      setMessage('')
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="container">
      <div className="dash-header">
        <div>
          <h1>Find work</h1>
          <p>Browse open jobs and apply with a short pitch.</p>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Link to="/student/applications" className="btn btn-ghost btn-sm">
            My applications
          </Link>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or skill…"
            style={{
              border: '1px solid var(--line)',
              borderRadius: 8,
              padding: '10px 14px',
              fontSize: 14,
              minWidth: 240,
              background: 'var(--surface)',
            }}
          />
        </div>
      </div>

      <div className="dash-body">
        {error && <div className="form-error">{error}</div>}

        {loading ? (
          <div className="loading-row">Loading open jobs…</div>
        ) : visibleJobs.length === 0 ? (
          <div className="empty-state">
            <h3>No open jobs right now</h3>
            <p>Check back soon — clients post new work regularly.</p>
          </div>
        ) : (
          <div className="job-grid">
            {visibleJobs.map((job) => {
              const applied = appliedIds.has(job.id)
              const isOpen = openJobId === job.id

              return (
                <JobCard
                  key={job.id}
                  job={job}
                  actions={
                    isOpen ? (
                      <div style={{ width: '100%' }}>
                        <textarea
                          className="field"
                          style={{
                            width: '100%',
                            border: '1px solid var(--line)',
                            borderRadius: 8,
                            padding: 10,
                            fontSize: 13.5,
                            minHeight: 70,
                            marginBottom: 8,
                          }}
                          placeholder="Why are you the right fit for this job?"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          autoFocus
                        />
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button
                            className="btn btn-student btn-sm"
                            disabled={submitting || !message.trim()}
                            onClick={() => handleApply(job.id)}
                          >
                            {submitting ? 'Sending…' : 'Send application'}
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => {
                              setOpenJobId(null)
                              setMessage('')
                            }}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : applied ? (
                      <button className="btn btn-ghost btn-sm btn-block" disabled>
                        Applied ✓
                      </button>
                    ) : (
                      <button
                        className="btn btn-student btn-sm btn-block"
                        onClick={() => {
                          setOpenJobId(job.id)
                          setMessage('')
                        }}
                      >
                        Apply
                      </button>
                    )
                  }
                />
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
