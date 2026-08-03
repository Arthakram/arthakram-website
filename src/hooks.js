import { useEffect, useRef, useState } from 'react'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Reveals an element once, the first time it scrolls into view. */
export function useReveal({ threshold = 0.18, rootMargin = '0px 0px -8% 0px' } = {}) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || shown) return
    if (prefersReducedMotion()) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold, rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [shown, threshold, rootMargin])

  return [ref, shown]
}

/** Counts 0 -> target once visible. Eases out so it settles rather than stops. */
export function useCountUp(target, { duration = 1500 } = {}) {
  // threshold 0 so a figure that is only partly on screen still counts up
  // rather than sitting at a misleading zero.
  const [ref, shown] = useReveal({ threshold: 0, rootMargin: '0px' })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!shown) return
    if (prefersReducedMotion()) {
      setValue(target)
      return
    }
    let raf
    let start
    const tick = (now) => {
      start ??= now
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(target * eased))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [shown, target, duration])

  return [ref, value]
}

/** True once the page has scrolled past `offset`. Drives the nav backdrop. */
export function useScrolled(offset = 16) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])
  return scrolled
}

/**
 * Which section is currently in view, for nav underlining.
 * Uses the section whose top is nearest the top of the viewport.
 */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const onScroll = () => {
      let best = null
      let bestDist = Infinity
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const dist = Math.abs(el.getBoundingClientRect().top - 90)
        if (dist < bestDist) {
          bestDist = dist
          best = id
        }
      }
      setActive(best)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ids])
  return active
}

/**
 * Drifts the cropped arcs as the page scrolls. The arcs are the load-bearing
 * shape of the identity, so they move slowly and never rotate far enough to
 * read as a spinning graphic.
 */
export function useArcParallax() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    let raf = 0
    const update = () => {
      raf = 0
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      // -1 (below the fold) .. 1 (scrolled past)
      const p = Math.max(-1, Math.min(1, 1 - (rect.top + rect.height / 2) / vh))
      el.style.setProperty('--p', p.toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return ref
}
