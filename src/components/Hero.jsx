export default function Hero() {
  return (
    <section id="hero" className="hero">
      {/* Fades up after curtain lifts */}
      <p className="hero-label hero-fade">fullstack engineer · new york, ny</p>

      <h1>
        <span className="hero-word">
          <span>bryan</span>
        </span>
        <br />
        <span className="hero-word">
          <span><em>navarro.</em></span>
        </span>
      </h1>

      <div className="hero-sub hero-fade" style={{ '--delay': '2' }}>
        <p>
          i use front-end and back-end to build web applications
          and software that's purposeful, fast, and clean.
        </p>
      </div>

      <hr className="hero-divider hero-fade" style={{ '--delay': '3' }} />
    </section>
  )
}
