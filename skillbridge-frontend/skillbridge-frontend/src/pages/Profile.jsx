import { useEffect, useState } from 'react'
import { api } from '../api/client.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Profile() {
  const { user } = useAuth()

  const [bio, setBio] = useState('')
  const [skills, setSkills] = useState('')
  const [experience, setExperience] = useState('')
  const [portfolioLink, setPortfolioLink] = useState('')
  const [hourlyRate, setHourlyRate] = useState('')

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    let cancelled = false
    api
      .getProfile(user.email)
      .then((data) => {
        if (cancelled || !data) return
        setBio(data.bio || '')
        setSkills((data.skills || []).join(', '))
        setExperience(data.experience || '')
        setPortfolioLink(data.portfolioLink || '')
        setHourlyRate(data.hourlyRate ?? '')
      })
      .catch(() => {
        // No profile saved yet for this account — that's fine, start blank.
      })
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
  }, [user.email])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    setSaved(false)
    try {
      await api.saveProfile({
        userId: user.email,
        bio,
        skills: skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        experience,
        portfolioLink,
        hourlyRate: hourlyRate ? Number(hourlyRate) : null,
      })
      setSaved(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="container loading-row">Loading profile…</div>

  return (
    <div className="container form-page">
      <div className="form-page-head">
        <h1>Your profile</h1>
        <p>
          {user.role === 'CLIENT'
            ? 'Tell students a bit about you and how you work with the people you hire.'
            : 'This is what clients see when you apply to a job — make it count.'}
        </p>
      </div>

      <div className="panel" style={{ maxWidth: 640 }}>
        {error && <div className="form-error">{error}</div>}
        {saved && <div className="form-success">Profile saved.</div>}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="bio">Bio</label>
            <textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="A couple of sentences about you and what you're good at."
            />
          </div>

          <div className="form-grid">
            <div className="field field-full">
              <label htmlFor="skills">Skills</label>
              <input
                id="skills"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="React, Copywriting, Video editing"
              />
              <div className="field-hint">Separate skills with commas.</div>
            </div>

            <div className="field">
              <label htmlFor="experience">Experience</label>
              <input
                id="experience"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                placeholder="2 years freelance design"
              />
            </div>

            <div className="field">
              <label htmlFor="hourlyRate">Hourly rate (USD)</label>
              <input
                id="hourlyRate"
                type="number"
                min="0"
                step="1"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(e.target.value)}
                placeholder="25"
              />
            </div>

            <div className="field field-full">
              <label htmlFor="portfolioLink">Portfolio link</label>
              <input
                id="portfolioLink"
                value={portfolioLink}
                onChange={(e) => setPortfolioLink(e.target.value)}
                placeholder="https://yourportfolio.com"
              />
            </div>
          </div>

          <button
            type="submit"
            className={`btn ${user.role === 'CLIENT' ? 'btn-client' : 'btn-student'}`}
            disabled={saving}
          >
            {saving ? 'Saving…' : 'Save profile'}
          </button>
        </form>
      </div>
    </div>
  )
}
