import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api/client.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function PostJob() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [budget, setBudget] = useState('')
  const [skills, setSkills] = useState('')
  const [deadline, setDeadline] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const payload = {
        title,
        description,
        budget: budget ? Number(budget) : null,
        requiredSkills: skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        deadline: deadline || null,
      }
      await api.createJob(payload, user.email)
      navigate('/client')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container form-page">
      <div className="form-page-head">
        <h1>Post a job</h1>
        <p>Give students enough detail to write a real application, not a guess.</p>
      </div>

      <div className="panel" style={{ maxWidth: 640 }}>
        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="title">Job title</label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Build a landing page for our club"
            />
          </div>

          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              placeholder="What needs to get done, and what a good outcome looks like."
            />
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="budget">Budget (USD)</label>
              <input
                id="budget"
                type="number"
                min="0"
                step="1"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="250"
              />
            </div>

            <div className="field">
              <label htmlFor="deadline">Deadline</label>
              <input
                id="deadline"
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
              />
            </div>

            <div className="field field-full">
              <label htmlFor="skills">Required skills</label>
              <input
                id="skills"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="React, Figma, Copywriting"
              />
              <div className="field-hint">Separate skills with commas.</div>
            </div>
          </div>

          <button type="submit" className="btn btn-client" disabled={loading}>
            {loading ? 'Posting…' : 'Post job'}
          </button>
        </form>
      </div>
    </div>
  )
}
