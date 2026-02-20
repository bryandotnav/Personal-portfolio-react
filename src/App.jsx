import { useState, useEffect } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [theme, setTheme] = useState('light')

  // Apply theme attribute to <html> so CSS vars respond
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Fire page-load animation: add .loaded to <body> after curtain delay
  useEffect(() => {
    const timer = setTimeout(() => {
      document.body.classList.add('loaded')
    }, 200)
    return () => clearTimeout(timer)
  }, [])

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light')

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* Page-load curtain */}
      <div className="page-curtain" aria-hidden="true" />

      <Nav theme={theme} toggleTheme={toggleTheme} scrollTo={scrollTo} />

      <main>
        <Hero />
        <Marquee />
        <Projects />
        <About />
      </main>

      <Contact />
      <Footer />
    </>
  )
}
