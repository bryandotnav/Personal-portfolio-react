// src/components/Marquee.jsx

const SKILLS = [
  'javascript',
  'html & css',
  'node.js',
  'git & github',
  'cli tools',
  'oop',
  'react',
]

export default function Marquee() {
  // Doubled so the CSS loop is seamless
  const items = [...SKILLS, ...SKILLS]

  return (
    <div className="marquee-section" aria-hidden="true">
      <div className="marquee-track">
        {items.map((skill, i) => (
          <span className="marquee-item" key={i}>
            {skill} <span className="marquee-dot" />
          </span>
        ))}
      </div>
    </div>
  )
}
