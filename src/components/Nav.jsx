// src/components/Nav.jsx

function BulbIcon({ on }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Glow rays — only shown when light mode is active (bulb is ON) */}
      {on && (
        <>
          <line x1="12" y1="1.5" x2="12" y2="0"   stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <line x1="19.8" y1="4.2" x2="20.9" y2="3.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <line x1="22.5" y1="12" x2="24" y2="12"  stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <line x1="4.2"  y1="4.2" x2="3.1" y2="3.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <line x1="1.5"  y1="12" x2="0"   y2="12"  stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
        </>
      )}

      {/* Bulb glass */}
      <path
        d="M9 21h6M12 3a6 6 0 0 1 6 6c0 2.22-1.21 4.16-3 5.2V17H9v-2.8A6.001 6.001 0 0 1 6 9a6 6 0 0 1 6-6z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={on ? 'currentColor' : 'none'}
        fillOpacity={on ? 0.15 : 0}
      />

      {/* Base lines */}
      <line x1="9"  y1="19" x2="15" y2="19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export default function Nav({ theme, toggleTheme, scrollTo }) {
  return (
    <header>
      <nav>
        <button className="nav-logo" onClick={() => scrollTo('hero')}>
          bryan navarro
        </button>

        <div className="nav-links">
          <button className="nav-link hide-mobile" onClick={() => scrollTo('projects')}>
            projects
          </button>
          <button className="nav-link hide-mobile" onClick={() => scrollTo('about')}>
            about me
          </button>

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            aria-label="Toggle theme"
          >
            <BulbIcon on={theme === 'light'} />
          </button>

          <button className="nav-link nav-cta" onClick={() => scrollTo('contact')}>
            get in touch
          </button>
        </div>
      </nav>
    </header>
  )
}
