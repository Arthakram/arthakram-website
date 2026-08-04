import { CONTACT, HERO, SOCIALS, STATS } from '../data'
import { useArcParallax } from '../hooks'
import { Arrow, Pic, SocialRow } from './Bits'

// Above the fold we lead with what the club has built and delivered rather
// than with prizes. The competition record lives in the stats band below.
//
// Read off STATS by label rather than restated here. These three figures were
// hardcoded twice and had already drifted out of step with the band once, which
// is the sort of thing a visitor spots and we do not. `as` is only a shorter
// label for the narrow hero row; a figure whose label no longer resolves drops
// out rather than taking the hero down with it.
const HEADLINE_FIGURES = [
  { from: 'Products shipped' },
  { from: 'Client projects' },
  { from: 'Product breakdowns', as: 'Products broken down' },
]
  .map(({ from, as }) => {
    const stat = STATS.find((s) => s.label === from)
    return stat ? { value: `${stat.value}${stat.suffix}`, label: as ?? stat.label } : null
  })
  .filter(Boolean)

/** Splits a headline line so the marker-highlight word can be wrapped. */
function Line({ text, markWord }) {
  if (!markWord || !text.includes(markWord)) return text
  const [before, after] = text.split(markWord)
  return (
    <>
      {before}
      <span className="mark">{markWord}</span>
      {after}
    </>
  )
}

export default function Hero() {
  const arcs = useArcParallax()

  return (
    <section className="hero" id="top" ref={arcs}>
      {/* Cropped arcs - giant circles bled off the edge so only an arc reads.
          They drift a little on scroll; --p is written by useArcParallax. */}
      <div
        className="arc arc--gradient hero__arc-a"
        style={{ transform: 'translate3d(calc(var(--p, 0) * 3.5vw), calc(var(--p, 0) * -5vw), 0)' }}
        aria-hidden="true"
      />
      <div
        className="arc arc--peach hero__arc-b"
        style={{ transform: 'translate3d(calc(var(--p, 0) * -4vw), calc(var(--p, 0) * -7vw), 0)' }}
        aria-hidden="true"
      />
      {/* Counter-arc - thin graphite stroke sweeping against the orange mass */}
      <div
        className="counter-arc hero__counter"
        style={{ transform: 'rotate(calc(var(--p, 0) * 14deg))' }}
        aria-hidden="true"
      />

      <div className="shell hero__grid">
        <div>
          <h1 className="display hero__title">
            {HERO.titleLines.map((line, i) => (
              <span className="hero__line" key={line}>
                <span style={{ '--rise-delay': `${160 + i * 110}ms` }}>
                  <Line text={line} markWord={HERO.markWord} />
                </span>
              </span>
            ))}
          </h1>

          <p className="lede hero__fade" style={{ '--rise-delay': '560ms' }}>
            {HERO.lede}
          </p>

          <p className="hero__claim hero__fade" style={{ '--rise-delay': '640ms' }}>
            {HERO.claim}
          </p>

          {/* Both actions are client actions. "Join Arthakram" used to hold the
              second slot, which asked a prospective client to choose between
              hiring us and applying to us. Membership is linked from its own
              band and the footer. */}
          <div className="hero__actions hero__fade" style={{ '--rise-delay': '720ms' }}>
            <a className="btn" href="#work">
              View selected work <Arrow />
            </a>
            <a
              className="btn btn--ghost"
              href={`mailto:${CONTACT.email}?subject=Project%20enquiry`}
            >
              Discuss a project
            </a>
          </div>

          {/* Co-brand, as on the brochure cover */}
          <div className="hero__affiliation hero__fade" style={{ '--rise-delay': '780ms' }}>
            <span>{HERO.affiliation}</span>
            <img
              src="/logos/rishihood-university.png"
              alt={CONTACT.university}
              width="94"
              height="32"
            />
          </div>
        </div>

        {/* Soft card: white panel, ~8pt radius, Blush footer strip carrying the
            labels. Keeps the small Graphite figures off the Ember arc, which
            they would otherwise fail contrast against. */}
        <div className="hero__aside hero__fade" style={{ '--rise-delay': '520ms' }}>
          {/* A group portrait of the team held this frame. Above the fold it
              answered "who are these people" before the page had answered "what
              have they built", so it is now the flagship product itself. The
              team photograph runs in the team section. */}
          <div className="hero__card">
            <figure className="hero__figure" style={{ margin: 0 }}>
              <Pic
                src="/products/lxos-dashboard"
                alt="The LXOS dashboard, built by Arthakram and rolling out across Rishihood University"
                loading="eager"
              />
              <span className="badge hero__figure-badge">LXOS &middot; in rollout</span>
            </figure>

            <dl className="hero__meta" style={{ margin: 0 }}>
              {HEADLINE_FIGURES.map((f) => (
                <div className="hero__meta-item" key={f.label}>
                  <dt className="hero__meta-value">{f.value}</dt>
                  <dd className="hero__meta-label" style={{ margin: 0 }}>
                    {f.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero__socials">
            <p className="eyebrow" style={{ margin: '0 0 0.85rem' }}>
              Follow the work
            </p>
            <SocialRow items={SOCIALS} />
          </div>
        </div>
      </div>
    </section>
  )
}
