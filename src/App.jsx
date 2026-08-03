import { useEffect, useState } from 'react'
import {
  BREAKDOWNS,
  CAPABILITIES,
  CONTACT,
  ENDORSEMENTS,
  FEATURED_QUOTE,
  GALLERY,
  MENTORS,
  POSITIONING,
  PRODUCTS,
  SOCIALS,
  STATS,
  TEAM,
  TRACKS,
  WORK,
  WRITING,
} from './data'
import { useArcParallax } from './hooks'
import { Arrow, LinkedInIcon, Pic, Reveal, SocialRow, Stagger, Stat } from './components/Bits'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Nav from './components/Nav'

function SectionHead({ eyebrow, title, children, id }) {
  return (
    <Reveal className="section-head" id={id}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h2">{title}</h2>
      {children}
    </Reveal>
  )
}

/** Social proof directly under the hero: the Vice Chancellor, on the record. */
function FeaturedQuote() {
  return (
    <section className="section proof" aria-label="Testimonial">
      <Reveal className="shell proof__inner">
        <span className="proof__glyph" aria-hidden="true">
          &ldquo;
        </span>
        <blockquote className="proof__quote">{FEATURED_QUOTE.text}</blockquote>
        <div className="proof__who">
          <span className="proof__avatar">
            <Pic src={FEATURED_QUOTE.photo} ext="webp" alt={FEATURED_QUOTE.name} />
          </span>
          <span>
            <span className="proof__name">{FEATURED_QUOTE.name}</span>
            <span className="proof__role">{FEATURED_QUOTE.role}</span>
          </span>
          <a className="proof__more" href="#testimonials">
            All testimonials <Arrow />
          </a>
        </div>
      </Reveal>
    </section>
  )
}

function Stats() {
  return (
    <section className="stats" aria-label="Track record">
      <div className="shell">
        <div className="stats__grid">
          {STATS.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Positioning() {
  const arcs = useArcParallax()
  return (
    <section className="section positioning" ref={arcs}>
      <div
        className="arc arc--blush positioning__arc"
        style={{ transform: 'translate3d(calc(var(--p, 0) * -3vw), calc(var(--p, 0) * -4vw), 0)' }}
        aria-hidden="true"
      />
      <div className="shell positioning__grid">
        <Reveal>
          <p className="eyebrow">{POSITIONING.eyebrow}</p>
          <h2 className="h2">{POSITIONING.title}</h2>
          <p className="body" style={{ marginTop: '1.5rem' }}>
            {POSITIONING.body}
          </p>
          <ul className="capabilities" role="list">
            {CAPABILITIES.map((c) => (
              <li className="badge badge--outline" key={c}>
                {c}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="learner" delay={120}>
          <h3 className="h3 learner__title">{POSITIONING.learnerTitle}</h3>
          <p className="body" style={{ margin: 0 }}>
            {POSITIONING.learner}
          </p>
          <p className="learner__kicker">{POSITIONING.kicker}</p>
        </Reveal>
      </div>
    </section>
  )
}

function Case({ item, flip, delay }) {
  return (
    <Reveal className={`case${flip ? ' case--flip' : ''}`} delay={delay}>
      <div className="case__media">
        <Pic src={item.photo} alt={item.photoAlt} />
      </div>
      <div className="case__body">
        <div className="case__top">
          <img className="case__logo" src={item.logo} alt={`${item.client} logo`} loading="lazy" />
          <span className={`badge${item.status === 'In progress' ? ' badge--quiet' : ''}`}>
            {item.status}
          </span>
        </div>

        <h3 className="h3 case__client">{item.client}</h3>
        <p className="case__note">{item.note}</p>
        <p className="body case__text">{item.body}</p>

        <ul className="case__metrics" role="list">
          {item.metrics.map((m) => (
            <li className="metric" key={m.label}>
              <div className="metric__value">{m.value}</div>
              <div className="metric__label">{m.label}</div>
            </li>
          ))}
        </ul>

        <div className="case__foot">
          <span className="eyebrow" style={{ margin: 0 }}>
            Consulting type
          </span>
          <span className="case__type">{item.type}</span>
        </div>
      </div>
    </Reveal>
  )
}

function Work() {
  return (
    <section className="section" id="work">
      <div className="shell">
        <SectionHead eyebrow="Consulting in action" title="Real mandates, real clients, real numbers.">
          <p className="body">
            Every engagement below was delivered by club members for a paying or
            partnering organisation. The figures are the ones our clients signed off on.
          </p>
        </SectionHead>

        <div className="work-list">
          {WORK.map((item, i) => (
            <Case item={item} key={item.id} flip={i % 2 === 1} delay={i * 90} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Breakdowns() {
  return (
    <section className="section section--blush" id="breakdowns">
      <div className="shell">
        <SectionHead
          eyebrow="Product breakdowns"
          title="We take products apart to learn how they were put together."
        >
          <p className="body">
            Thirty-plus teardowns across quick commerce, fintech, mobility, edtech, FMCG and
            public health. Each one produces a written thesis the whole club can argue with.
          </p>
        </SectionHead>
      </div>

      <Reveal>
        <Marquee items={BREAKDOWNS} />
      </Reveal>

      <div className="shell wall__foot">
        <p className="caption" style={{ maxWidth: '48ch', margin: 0 }}>
          Logos are the property of their respective owners and appear here only to identify
          the products we have studied.
        </p>
        <a className="btn btn--ghost" href="#competitions">
          What we do with them <Arrow />
        </a>
      </div>
    </section>
  )
}

function Competitions() {
  return (
    <section className="section" id="competitions">
      <div className="shell">
        <SectionHead
          eyebrow="Competitions"
          title="We put the work in front of rooms that judge it properly."
        >
          <p className="body">
            Competitions are how we pressure-test a thesis against people who have no reason
            to be kind about it. Smart India Hackathon, BITSOM, IIT Roorkee, Masters’ Union and
            Venture Varsity, among others. Some we have won, all of them taught us something we
            took back into client work.
          </p>
        </SectionHead>

        <Stagger className="gallery" step={55}>
          {GALLERY.map((shot) => (
            <Reveal
              key={shot.file}
              className={`shot${shot.size === 'wide' ? ' shot--wide' : ''}`}
              tabIndex={0}
            >
              <span className="badge shot__badge">{shot.badge}</span>
              <Pic src={`/gallery/${shot.file}`} alt={shot.caption} />
              <span className="shot__caption">{shot.caption}</span>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/** Initials, used where a mentor has no photograph we are licensed to publish. */
function Monogram({ name }) {
  const initials = name
    .replace(/^(Dr|Prof|Mr|Ms|Mrs)\.?\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
  return (
    <span className="mentor__monogram" aria-hidden="true">
      {initials}
    </span>
  )
}

function Mentors() {
  return (
    <section className="section section--ink" id="mentors">
      <div className="shell">
        <SectionHead
          eyebrow="Mentors & guest lectures"
          title="The people who trained us are the people who do this for a living."
        >
          <p className="body">
            A healthcare CEO, a communication coach, a former BCG consultant, an Expedia
            product manager, an AI architect, and the CBI officer who investigated the Satyam
            fraud. They cover the parts of the job a syllabus does not.
          </p>
        </SectionHead>

        <Stagger className="mentors" step={80}>
          {MENTORS.map((m) => {
            const Tag = m.href ? 'a' : 'div'
            const linkProps = m.href
              ? { href: m.href, target: '_blank', rel: 'noreferrer noopener' }
              : {}
            return (
              <Reveal as={Tag} className="mentor" key={m.name} {...linkProps}>
                <div
                  className={`mentor__media${m.photo ? '' : ' mentor__media--mono'}${
                    m.fit === 'photo' ? ' mentor__media--photo' : ''
                  }`}
                >
                  {m.company && (
                    <div className="mentor__company" aria-label={m.company.name}>
                      {m.company.logo ? (
                        <img src={m.company.logo} alt={m.company.name} />
                      ) : null}
                    </div>
                  )}
                  {m.photo ? (
                    <Pic src={m.photo} ext={m.fit === 'photo' ? 'jpg' : 'webp'} alt={m.name} />
                  ) : (
                    <Monogram name={m.name} />
                  )}
                </div>
                <div className="mentor__body">
                  <div className="mentor__name">{m.name}</div>
                  <div className="mentor__role">{m.role}</div>
                  <p className="mentor__text">{m.body}</p>
                </div>
              </Reveal>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}

function Products() {
  const [featured, ...rest] = PRODUCTS
  return (
    <section className="section" id="products">
      <div className="shell">
        <SectionHead eyebrow="What we ship" title="We build our own products, not just decks about them.">
          <p className="body">
            A club that only writes strategy never finds out where its strategy was wrong.
            These are ours — shipped, linked, and open to inspection.
          </p>
        </SectionHead>

        <Reveal className="product product--featured">
          <div className="product__split">
            <div className="product__copy">
              <div className="product__head">
                <div>
                  <span className="badge">{featured.status}</span>
                  <h3 className="h2 product__name">{featured.name}</h3>
                  <p className="product__tag">{featured.tag}</p>
                </div>
                {featured.lang && <span className="product__lang">{featured.lang}</span>}
              </div>
              <p className="body product__body">{featured.body}</p>
              {featured.note && <p className="product__note">{featured.note}</p>}

              {featured.endorsements && (
                <div className="product__endorsements" aria-label="LXOS rollout endorsements">
                  <span>Campus rollout endorsed by</span>
                  <div className="product__endorser-list">
                    {featured.endorsements.map((endorser) => (
                      <span className="product__endorser" key={endorser.name}>
                        <img src={endorser.photo} alt={endorser.name} />
                        {endorser.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {featured.builder && (
                <a
                  className="builder"
                  href={featured.builder.href}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <span className="builder__avatar">
                    <Pic src={featured.builder.photo} alt={featured.builder.name} />
                  </span>
                  <span>
                    <span className="builder__name">{featured.builder.name}</span>
                    <span className="builder__role">{featured.builder.role}</span>
                  </span>
                </a>
              )}

              <div className="product__links">
                {featured.site && (
                  <a className="btn" href={featured.site} target="_blank" rel="noreferrer noopener">
                    Open LXOS <Arrow />
                  </a>
                )}
                {featured.repo && (
                  <a
                    className="btn btn--ghost"
                    href={featured.repo}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Source
                  </a>
                )}
              </div>
            </div>

            <div className="product__shots">
              <figure className="shotframe shotframe--lg">
                <Pic src={featured.shot} alt={featured.shotAlt} />
              </figure>
              <div className="shotstrip">
                {featured.gallery.map((g) => (
                  <figure className="shotframe" key={g.src}>
                    <Pic src={g.src} alt={g.alt} />
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Stagger className="products" step={70}>
          {rest.map((p) => (
            <Reveal className="product" key={p.id}>
              {p.shot && (
                <figure className="shotframe product__shot">
                  <Pic src={p.shot} alt={p.shotAlt} />
                </figure>
              )}
              <div className="product__head">
                <div className="product__idline">
                  {p.mark ? (
                    <img className="product__mark" src={p.mark} alt="" width="40" height="40" />
                  ) : (
                    <span className="product__mark product__mark--type" aria-hidden="true">
                      {p.name[0]}
                    </span>
                  )}
                  <div>
                    <h3 className="h3 product__name">{p.name}</h3>
                    <p className="product__tag">{p.tag}</p>
                  </div>
                </div>
              </div>
              <p className="product__body">{p.body}</p>
              {p.tagline && <p className="product__tagline">{p.tagline}</p>}
              <div className="product__foot">
                <span className="product__meta">
                  {[p.lang, p.status].filter(Boolean).join(' · ')}
                </span>
                <span className="product__links product__links--sm">
                  {p.site && (
                    <a
                      className="product__link"
                      href={p.site}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      Live <Arrow />
                    </a>
                  )}
                  {p.repo && (
                    <a
                      className="product__link"
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      Source
                    </a>
                  )}
                </span>
              </div>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function Writing() {
  return (
    <section className="section section--blush" id="writing">
      <div className="shell">
        <SectionHead eyebrow="Writing" title="Every breakdown ends in something someone can argue with.">
          <p className="body">
            Long-form teardowns of Indian companies on Medium, and shorter analysis notes from
            the club’s LinkedIn. Each one commits to a position rather than summarising a
            news cycle.
          </p>
        </SectionHead>

        {/* Nine pieces, three across — a clean 3x3. */}
        <Stagger className="writing" step={55}>
          {WRITING.map((w) => (
            <Reveal
              as="a"
              className="post"
              key={w.title}
              href={w.href}
              target="_blank"
              rel="noreferrer noopener"
            >
              <div className="post__top">
                <span className={`badge${w.kind === 'Field note' ? ' badge--quiet' : ''}`}>
                  {w.kind}
                </span>
                <span className="post__where">{w.where}</span>
              </div>
              <h3 className="h3 post__title">{w.title}</h3>
              <p className="post__blurb">{w.blurb}</p>
              <span className="post__foot">
                {w.date && <span className="post__date">{w.date}</span>}
                <span className="post__read">
                  Read <Arrow />
                </span>
              </span>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function Endorsements() {
  return (
    <section className="section" id="testimonials">
      <div className="shell">
        <SectionHead eyebrow="Testimonials" title="What Rishihood University says about the work.">
          <p className="body">
            The Vice Chancellor, CEO and COO of Rishihood University on what Arthakram has
            built inside the institution.
          </p>
        </SectionHead>

        <Stagger className="endorsements" step={90}>
          {ENDORSEMENTS.map((e) => (
            <Reveal className="endorsement" key={e.name}>
              <span className="endorsement__glyph" aria-hidden="true">
                &ldquo;
              </span>
              <p className="endorsement__quote">{e.quote}</p>
              <div className="endorsement__who">
                <span className="endorsement__avatar">
                  <Pic src={e.photo} ext="webp" alt={e.name} />
                </span>
                <span>
                  <span className="endorsement__name">{e.name}</span>
                  <span className="endorsement__role" style={{ display: 'block' }}>
                    {e.role}
                  </span>
                </span>
              </div>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function Member({ person, delay }) {
  const Wrapper = person.linkedin ? 'a' : 'div'
  const linkProps = person.linkedin
    ? {
        href: person.linkedin,
        target: '_blank',
        rel: 'noreferrer noopener',
        'aria-label': `${person.name} on LinkedIn`,
      }
    : {}

  return (
    <Reveal as={Wrapper} className="member" delay={delay} {...linkProps}>
      <span className="member__card">
        <Pic src={person.photo} ext="webp" alt={person.name} />
        {person.linkedin && (
          <span className="member__li">
            <LinkedInIcon />
          </span>
        )}
      </span>
      <span className="member__name" style={{ display: 'block' }}>
        {person.name}
      </span>
      <span className="member__role" style={{ display: 'block' }}>
        {person.role}
        {person.role2 && (
          <>
            <br />
            {person.role2}
          </>
        )}
      </span>
    </Reveal>
  )
}

function Team() {
  return (
    <section className="section section--blush" id="team">
      <div className="shell">
        <SectionHead eyebrow="Heart of Arthakram" title="The people accountable for the work.">
          <p className="body">
            A flat core team with named owners for product, consulting, research, operations
            and competitions. Every engagement on this page was run by the people below.
          </p>
        </SectionHead>

        <Stagger className="team" step={55}>
          {TEAM.map((person) => (
            <Member person={person} key={person.name} />
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function Tracks() {
  return (
    <section className="section" id="join">
      <div className="shell">
        <SectionHead eyebrow="Two ways in" title="Hire the club, or join it.">
          <p className="body">
            We take on external mandates and we recruit through referral. Both start with the
            same inbox.
          </p>
        </SectionHead>

        <Stagger className="tracks" step={110}>
          {TRACKS.map((t, i) => (
            <Reveal className={`track${i === 0 ? ' track--accent' : ''}`} key={t.id}>
              <p className="eyebrow">{t.eyebrow}</p>
              <h3 className="h2 track__title" style={{ fontSize: 'clamp(1.6rem, 1rem + 1.7vw, 2.25rem)' }}>
                {t.title}
              </h3>
              <p className="body" style={{ margin: 0 }}>
                {t.body}
              </p>

              <p className="eyebrow" style={{ margin: '1.75rem 0 0' }}>
                {t.stepsTitle}
              </p>
              <ol className="track__steps">
                {t.steps.map((s) => (
                  <li className="track__step" key={s.label}>
                    <span className="track__step-label">{s.label}</span>
                    <p className="track__step-text">{s.text}</p>
                  </li>
                ))}
              </ol>

              <div className="track__cta">
                <a className="btn" href={t.cta.href}>
                  {t.cta.label} <Arrow />
                </a>
              </div>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function Closer() {
  const arcs = useArcParallax()
  return (
    <section className="section closer" ref={arcs}>
      <div
        className="arc arc--gradient closer__arc"
        style={{ transform: 'translate3d(0, calc(var(--p, 0) * -4vw), 0)' }}
        aria-hidden="true"
      />
      <div
        className="counter-arc closer__counter"
        style={{ transform: 'rotate(calc(var(--p, 0) * -12deg))' }}
        aria-hidden="true"
      />

      <Reveal className="shell closer__inner">
        {/* On Ember the brand kit specifies the solid-white mark */}
        <img
          className="closer__mark"
          src="/brand/arthakram-mark-light.svg"
          alt=""
          width="48"
          height="68"
        />
        <h2 className="closer__title">
          For the
          <span className="closer__pct">1%</span>
        </h2>
        <p className="lede closer__lede">
          Ready to build India&rsquo;s next big products? Or to put a team on your hardest
          business question? Either way, start with one email.
        </p>
        <a className="closer__mail" href={`mailto:${CONTACT.email}`}>
          {CONTACT.email} <Arrow />
        </a>
      </Reveal>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__top">
          <div>
            <span className="footer__logo">
              <img
                src="/brand/arthakram-lockup-light.svg"
                alt="Arthakram"
                width="188"
                height="40"
              />
            </span>
            <p className="footer__tag">
              Product &amp; Consulting Club, Rishihood University. Turning classroom learnings
              into boardroom impact.
            </p>
          </div>

          <div className="footer__right">
            <nav className="footer__links" aria-label="Footer">
              <a className="footer__link" href="#work">
                Client work
              </a>
              <a className="footer__link" href="#breakdowns">
                Breakdowns
              </a>
              <a className="footer__link" href="#competitions">
                Competitions
              </a>
              <a className="footer__link" href="#team">
                Team
              </a>
              <a className="footer__link" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
            </nav>
            <SocialRow items={SOCIALS} className="socials--footer" />
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} Arthakram · {CONTACT.edition}
          </span>
          <span className="footer__uni">
            <img src="/logos/rishihood-university.png" alt="" width="76" height="26" />
            <span>{CONTACT.university}</span>
          </span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [ready, setReady] = useState(false)

  // Let the fonts settle before the hero plays, so the words rise in their
  // final typeface rather than reflowing mid-animation.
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
        <FeaturedQuote />
        <Stats />
        <Positioning />
        <Work />
        <Products />
        <Writing />
        <Breakdowns />
        <Competitions />
        <Mentors />
        <Endorsements />
        <Team />
        <Tracks />
        <Closer />
      </main>
      <Footer />
    </div>
  )
}
