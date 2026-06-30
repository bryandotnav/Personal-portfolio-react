import { useScrollReveal } from '../hooks/useScrollReveal'

const PROJECTS = [
  {
    id: 1,
    name: 'incident log tracker',
    tag: 'javascript · cli tool',
    desc: 'open, assign, and resolve any incident you and your company comes across — built as a command-line interface with javascript.',
    img: '/img/incident-tracker.png',
    href: 'https://github.com/bryandotnav/incident-tracker-cli',
    featured: true,
  },
  {
    id: 2,
    name: 'shelf',
    tag: 'react · express · postgres',
    desc: 'full-stack book and movie tracking app with session-based auth, social follow/feed features, and third-party api recommendations.',
    img: null,
    href: 'https://github.com/bryandotnav/shelf',
    featured: true,
  },
  {
    id: 3,
    name: 'coming soon',
    tag: 'next project',
    desc: 'more projects in the works — check back soon.',
    img: null,
    href: '#',
    featured: false,
  },
]

function ProjectCard({ project, delay }) {
  return (
    <article
      className={`project-card reveal${project.featured ? ' featured' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="project-img-wrap">
        {project.img ? (
          <img
            src={project.img}
            alt={project.name}
            onError={(e) => {
              e.currentTarget.parentElement.innerHTML =
                `<div class="project-img-placeholder">0${project.id}</div>`
            }}
          />
        ) : (
          <div className="project-img-placeholder">0{project.id}</div>
        )}
      </div>

      <div className="project-info">
        <div>
          <p className="project-name">{project.name}</p>
          <p className="project-tag">{project.tag}</p>
        </div>
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer"
          className="project-arrow"
          aria-label={`View ${project.name} on GitHub`}
        >
          ↗
        </a>
      </div>

      <p className="project-desc">{project.desc}</p>
    </article>
  )
}

export default function Projects() {
  useScrollReveal()

  return (
    <section id="projects" className="section">
      <div className="section-header reveal">
        <h2>projects.</h2>
        <span className="section-count">0{PROJECTS.filter(p => p.featured).length} works</span>
      </div>

      <div className="project-grid">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.id} project={p} delay={i * 0.1} />
        ))}
      </div>
    </section>
  )
}
