// src/hooks/useScrollReveal.js
import { useEffect } from 'react'

/**
 * Attaches an IntersectionObserver to every `.reveal` element
 * and adds `.visible` when they enter the viewport.
 * 
 * Call this once at the top of any section component.
 */
export function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.visible)')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target) // fire once
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    els.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}
