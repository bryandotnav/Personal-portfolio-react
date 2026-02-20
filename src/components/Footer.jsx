// src/components/Footer.jsx

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <span className="footer-name">bryan navarro</span>

        <nav className="footer-links" aria-label="Social links">
          <a href="https://github.com/bryandotnav" target="_blank" rel="noreferrer">github</a>
          <a href="https://leetcode.com/u/bryan001700/" target="_blank" rel="noreferrer">leetcode</a>
          <a href="https://www.linkedin.com/in/bryan-navarro-yan/" target="_blank" rel="noreferrer">linkedin</a>
        </nav>

        <p className="footer-copy">thanks for checking me out!</p>
      </div>
    </footer>
  )
}
