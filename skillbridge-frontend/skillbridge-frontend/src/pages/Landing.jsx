import { Link } from 'react-router-dom'
import BridgeMotif from '../components/BridgeMotif.jsx'

const steps = [
  {
    title: 'Post the work',
    body: 'Clients describe the job, the budget, and the skills it needs. It goes live for every student on SkillBridge to see.',
  },
  {
    title: 'Apply with intent',
    body: 'Students browse open jobs and send a short pitch explaining why they are the right fit.',
  },
  {
    title: 'Deliver and build a track record',
    body: 'Clients review applicants and bring the right student on board. Real work, real experience.',
  },
]

export default function Landing() {
  return (
    <div>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">For students & clients</span>
            <h1>
              Real work.
              <br />
              Real skills.
              <br />
              <em>One bridge</em> between them.
            </h1>
            <p className="hero-sub">
              SkillBridge connects clients who need work done with students who are ready to do
              it — no middleman, no inflated resumes, just posted jobs and honest applications.
            </p>
            <div className="hero-cta">
              <Link to="/register?role=CLIENT" className="btn btn-client">
                I need work done
              </Link>
              <Link to="/register?role=STUDENT" className="btn btn-student">
                I want to find work
              </Link>
            </div>
            <p className="hero-note">Free to join. Already have an account? <Link to="/login">Log in</Link>.</p>
          </div>

          <BridgeMotif />
        </div>
      </section>

      <section className="how">
        <div className="container">
          <div className="how-head">
            <h2>How the bridge holds together</h2>
            <p>Three steps, in order, every time a job moves from idea to done.</p>
          </div>

          <div className="how-steps">
            {steps.map((step, i) => (
              <div className="how-step" key={step.title}>
                <div className="how-step-index">{String(i + 1).padStart(2, '0')}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
