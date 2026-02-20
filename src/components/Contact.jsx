// src/components/Contact.jsx
import { useScrollReveal } from '../hooks/useScrollReveal'

const DETAILS = [
  { label: 'github',    val: 'github',      href: 'https://github.com/bryandotnav' },
  { label: 'leetcode',  val: 'leetcode',   href: 'https://leetcode.com/u/bryan001700/' },
  { label: 'linkedin',  val: 'linkedin', href: 'https://www.linkedin.com/in/bryan-navarro-yan/' },
  { label: 'based in',  val: 'new york, ny' },
  { label: 'available for', val: 'internships/apprenticeships & junior roles' },
]

export default function Contact() {
  useScrollReveal()

  return (
    <section id="contact" className="contact-section">
      <div className="contact-inner">

        {/* ── Left: info ── */}
        <div className="contact-left reveal">
          <h2>get in<br /><em>touch.</em></h2>
          <p>
            i always love connecting with new people. if you'd like to reach out,
            send a message or find me on any of the links below.
          </p>
          <div className="contact-detail">
            {DETAILS.map((item) => (
              <div key={item.label}>
                <div className="contact-detail-label">{item.label}</div>
                <div className="contact-detail-val">
                  {item.href
                    ? <a href={item.href} target="_blank" rel="noreferrer">{item.val}</a>
                    : item.val}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: form ── */}
        <form
          className="contact-form reveal"
          style={{ transitionDelay: '0.15s' }}
          action="https://formspree.io/f/mgokdjoq"
          method="POST"
        >
          <div className="form-row">
            <div className="field">
              <label htmlFor="firstName">first name</label>
              <input type="text" id="firstName" name="firstName" placeholder="John" />
            </div>
            <div className="field">
              <label htmlFor="lastName">last name</label>
              <input type="text" id="lastName" name="lastName" placeholder="Doe" />
            </div>
          </div>

          <div className="field">
            <label htmlFor="email">email</label>
            <input type="email" id="email" name="email" placeholder="john@example.com" />
          </div>

          <div className="field">
            <label htmlFor="message">message</label>
            <textarea id="message" name="message" rows="6" placeholder="hey bryan, let's connect..." />
          </div>

          <button type="submit" className="form-submit">send message →</button>
        </form>

      </div>
    </section>
  )
}
