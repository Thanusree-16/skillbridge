// The signature visual: two nodes (a client and a student) joined by a
// travelling dashed line, with small "job" nodes strung along the path —
// a literal bridge between people who need work done and people who want it.
export default function BridgeMotif({ variant = 'wide' }) {
  if (variant === 'mark') {
    return (
      <svg viewBox="0 0 26 26" className="brand-mark" aria-hidden="true">
        <circle cx="5" cy="13" r="4" fill="#2e5c56" />
        <circle cx="21" cy="13" r="4" fill="#c97a2b" />
        <line x1="9" y1="13" x2="17" y2="13" stroke="#1c2541" strokeWidth="1.6" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 480 260" className="bridge-motif" aria-hidden="true">
      <line x1="60" y1="130" x2="420" y2="130" stroke="#e3ddcd" strokeWidth="2" />
      <line
        className="bridge-dash"
        x1="60"
        y1="130"
        x2="420"
        y2="130"
        stroke="#1c2541"
        strokeWidth="2"
        strokeOpacity="0.55"
      />

      {[130, 195, 260, 325, 390].map((x, i) => (
        <circle key={x} cx={x} cy="130" r={i === 2 ? 5 : 3.5} fill="#8991a4" opacity="0.7" />
      ))}

      <g>
        <circle cx="60" cy="130" r="34" fill="#e3ece9" />
        <circle cx="60" cy="130" r="34" fill="none" stroke="#2e5c56" strokeWidth="1.5" />
        <text
          x="60"
          y="136"
          textAnchor="middle"
          fontFamily="Fraunces, serif"
          fontSize="15"
          fill="#2e5c56"
        >
          Client
        </text>
      </g>

      <g>
        <circle cx="420" cy="130" r="34" fill="#f6e8d7" />
        <circle cx="420" cy="130" r="34" fill="none" stroke="#c97a2b" strokeWidth="1.5" />
        <text
          x="420"
          y="136"
          textAnchor="middle"
          fontFamily="Fraunces, serif"
          fontSize="15"
          fill="#c97a2b"
        >
          Student
        </text>
      </g>

      <text x="240" y="90" textAnchor="middle" fontSize="12" fill="#8991a4" letterSpacing="0.08em">
        SKILLS · JOBS · TRUST
      </text>
      <text x="240" y="185" textAnchor="middle" fontSize="12" fill="#8991a4" letterSpacing="0.08em">
        POST · APPLY · DELIVER
      </text>
    </svg>
  )
}
