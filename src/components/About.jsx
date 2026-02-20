// src/components/About.jsx
import { useScrollReveal } from '../hooks/useScrollReveal'

const SKILLS = ['HTML', 'CSS', 'JavaScript', 'Git', 'Node.js', 'OOP', 'CLI', 'UML']

export default function About() {
  useScrollReveal()

  return (
    <section id="about" className="section">
      <div className="section-header reveal">
        <h2>about me.</h2>
      </div>

      <div className="about-grid">
        {/* ── Left: text ── */}
        <div className="about-text">
          <p className="lead reveal">
            hey — i'm a software engineering fellow at marcy lab in brooklyn, ny,
            originally from the bronx. i love to build things and constantly push
            myself to learn and grow.
          </p>
          <p className="reveal" style={{ transitionDelay: '0.1s' }}>
            before tech i didn't have many career interests — switched my major
            three times before deciding i was wasting time. my curiosity in how
            software is built pulled me in, and i haven't looked back.
          </p>
          <p className="reveal" style={{ transitionDelay: '0.2s' }}>
            since then i've learned javascript, dug deep into oop, git/github,
            html, css, uml, and the command line — even building a cli project
            i'm really proud of.
          </p>
          <p className="reveal" style={{ transitionDelay: '0.3s' }}>
            outside of coding, you'll find me watching baseball, playing tennis,
            or deep in a video game.
          </p>

          <div className="skills-block reveal" style={{ transitionDelay: '0.4s' }}>
            <p className="skills-label">technical skills</p>
            <div className="skills-pills">
              {SKILLS.map((s) => (
                <span key={s} className="skill-pill">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
