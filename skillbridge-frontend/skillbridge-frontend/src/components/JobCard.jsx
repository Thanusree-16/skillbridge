function formatDate(value) {
  if (!value) return 'No deadline'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

function formatBudget(value) {
  if (value === null || value === undefined) return '—'
  return `$${Number(value).toLocaleString()}`
}

export default function JobCard({ job, actions }) {
  const statusKey = (job.status || 'open').toLowerCase()

  return (
    <article className="job-card">
      <div className="job-card-top">
        <div>
          <span className={`tag ${statusKey}`}>{(job.status || 'OPEN').replace('_', ' ')}</span>
          <h3 style={{ marginTop: 8 }}>{job.title}</h3>
        </div>
        <div className="job-budget">{formatBudget(job.budget)}</div>
      </div>

      <p className="job-desc">{job.description}</p>

      {job.requiredSkills && job.requiredSkills.length > 0 && (
        <div className="skill-chip-row">
          {job.requiredSkills.map((skill) => (
            <span className="skill-chip" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      )}

      <div className="job-meta">
        <span>{job.clientEmail}</span>
        <span>Due {formatDate(job.deadline)}</span>
      </div>

      {actions && <div className="card-actions">{actions}</div>}
    </article>
  )
}
