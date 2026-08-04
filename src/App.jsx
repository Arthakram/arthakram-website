import { useEffect, useState } from 'react'
import Hero from './components/Hero'
import Nav from './components/Nav'
import {
  Blogs,
  Breakdowns,
  Closer,
  Competitions,
  Endorsements,
  Footer,
  HowWeWork,
  Join,
  Mentors,
  Partner,
  Products,
  Stats,
  Team,
  Work,
} from './sections'

/**
 * The original single-page build, kept working while the Next.js routes come up
 * alongside it (`npm run dev` serves this, `npm run next` serves the split
 * site). Every section now lives in `sections.jsx` so both entry points compose
 * the same components rather than drifting apart.
 */
export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    const start = () => {
      if (!cancelled) requestAnimationFrame(() => setReady(true))
    }
    if (document.fonts?.ready) document.fonts.ready.then(start)
    else start()
    const safety = setTimeout(start, 900)
    return () => {
      cancelled = true
      clearTimeout(safety)
    }
  }, [])

  return (
    <div className={ready ? 'is-ready' : undefined}>
      <a className="skip" href="#work">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Work />
        <Products />
        <HowWeWork />
        <Blogs />
        <Breakdowns />
        <Competitions />
        <Mentors />
        <Endorsements />
        <Team />
        <Partner />
        <Join />
        <Closer />
      </main>
      <Footer />
    </div>
  )
}
