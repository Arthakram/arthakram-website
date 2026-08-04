import { useEffect, useState } from 'react'
import {
  BLOGS,
  BREAKDOWNS,
  CAPABILITIES,
  CLIENTS,
  CONTACT,
  ENDORSEMENTS,
  GALLERY,
  HOW_WE_WORK,
  MEMBERSHIP,
  MENTORS,
  PARTNER,
  POSITIONING,
  PRODUCTS,
  SOCIALS,
  STATS,
  TEAM,
  WORK,
  WORK_ACTIVE,
} from './data'
import { useArcParallax } from './hooks'
import { Arrow, LinkedInIcon, Pic, Reveal, Rich, SocialRow, Stagger, Stat } from './components/Bits'
import Marquee from './components/Marquee'

/**
 * `level` exists because these blocks are reused across routes: a section on the
 * home page is an h2 under the hero's h1, and the same block at the top of its
 * own index page has to be the h1. Passing the level keeps one document outline
 * per page instead of pages with no h1 at all.
 */
export function SectionHead({ eyebrow, title, children, id, level = 2 }) {
  const Heading = level === 1 ? 'h1' : 'h2'
  return (
    <Reveal className="section-head" id={id}>
      <p className="eyebrow">{eyebrow}</p>
      <Heading className="h2">{title}</Heading>
      {children}
    </Reveal>
  )
}

/** Category and theme chips. Quiet by design - they label, they do not shout. */
export function Tags({ items, className = '' }) {
  if (!items?.length) return null
  return (
    <ul className={`tags ${className}`.trim()} role="list">
      {items.map((t) => (
        <li className="tag" key={t}>
          {t}
        </li>
      ))}
    </ul>
  )
}

/**
 * Build notes for a product: how it is made, what was decided and what is
 * still open. Collapsed by default so the products section stays scannable -
 * a native <details>, so it works with keyboard and search-in-page.
 */
export function BuildNotes({ build, tone = '' }) {
  if (!build) return null
  return (
    <details className={`bnotes ${tone}`.trim()}>
      <summary className="bnotes__summary">
        <span className="bnotes__label">
          <span className="bnotes__caret" aria-hidden="true">
            ▸
          </span>
          Build notes
        </span>
        <span className="bnotes__stack">{build.stack}</span>
      </summary>
      <dl className="bnotes__body">
        <div className="bnotes__pair">
          <dt className="bnotes__key">Stack</dt>
          <dd className="bnotes__val">{build.stack}</dd>
        </div>
        {build.notes.map((n) => (
          <div className="bnotes__pair" key={n.label}>
            <dt className="bnotes__key">{n.label}</dt>
            <dd className="bnotes__val">{n.text}</dd>
          </div>
        ))}
      </dl>
    </details>
  )
}

/**
 * Who built a product, credited on the product. `href` is that person's
 * LinkedIn, so the chip carries the LinkedIn mark rather than a bare arrow -
 * the link says where it goes before you click it.
 */
export function Builder({ builder }) {
  return (
    <a
      className="builder"
      href={builder.href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`${builder.name} on LinkedIn`}
    >
      <span className="builder__avatar">
        <Pic src={builder.photo} alt={builder.name} />
      </span>
      <span className="builder__who">
        <span className="builder__name">{builder.name}</span>
        <span className="builder__role">{builder.role}</span>
      </span>
      <span className="builder__li" aria-hidden="true">
        <LinkedInIcon />
      </span>
    </a>
  )
}

// The Vice Chancellor's pull-quote used to run directly under the hero. It is
// the same quote the testimonials section carries in full, and university
// praise is institutional proof rather than market proof - so it now appears
// once, after the client work has made its own case.

export function Stats() {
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

/**
 * The delivery model, in the client path. This is where capability marketing
 * used to sit ("Strategic Planning, Market Analysis, Operational Excellence"),
 * which said nothing a reader could act on. Five steps, what we need back, and
 * the service lines named after the mandates that produced them.
 */
export function HowWeWork() {
  return (
    <section className="section section--blush" id="how-we-work">
      <div className="shell">
        <SectionHead eyebrow={HOW_WE_WORK.eyebrow} title={HOW_WE_WORK.title}>
          <p className="body">{HOW_WE_WORK.body}</p>
          <ul className="capabilities" role="list">
            {CAPABILITIES.map((c) => (
              <li className="badge badge--outline" key={c}>
                {c}
              </li>
            ))}
          </ul>
        </SectionHead>

        <div className="lx__facets">
          <Reveal className="soft-panel">
            <p className="eyebrow">The five steps</p>
            <ol className="modules" role="list">
              {HOW_WE_WORK.steps.map((s, i) => (
                <li className="module" key={s.name}>
                  <span className="module__no" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="module__name">{s.name}</span>
                  <span className="module__text">{s.text}</span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="soft-panel" delay={110}>
            <p className="eyebrow">{HOW_WE_WORK.needsTitle}</p>
            <ul className="roles" role="list">
              {HOW_WE_WORK.needs.map((n) => (
                <li className="role" key={n.name}>
                  <span className="role__name">{n.name}</span>
                  <span className="role__text">{n.text}</span>
                </li>
              ))}
            </ul>
            <p className="caption roles__note">{HOW_WE_WORK.note}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/**
 * The membership band. Recruiting copy - the "ideal learner" spread and the
 * referral process - kept together at the foot of the page so it never competes
 * with the client path above it.
 */
export function Join() {
  const arcs = useArcParallax()
  return (
    <section className="section positioning" id="join" ref={arcs}>
      <div
        className="arc arc--blush positioning__arc"
        style={{ transform: 'translate3d(calc(var(--p, 0) * -3vw), calc(var(--p, 0) * -4vw), 0)' }}
        aria-hidden="true"
      />
      <div className="shell positioning__grid">
        <Reveal>
          <p className="eyebrow">{MEMBERSHIP.eyebrow}</p>
          <h2 className="h2">{MEMBERSHIP.title}</h2>
          <p className="body" style={{ marginTop: '1.5rem' }}>
            {MEMBERSHIP.body}
          </p>

          <p className="eyebrow" style={{ margin: '1.75rem 0 0' }}>
            {MEMBERSHIP.stepsTitle}
          </p>
          <ol className="track__steps">
            {MEMBERSHIP.steps.map((s) => (
              <li className="track__step" key={s.label}>
                <span className="track__step-label">{s.label}</span>
                <p className="track__step-text">{s.text}</p>
              </li>
            ))}
          </ol>

          <div className="track__cta">
            <a className="btn" href={MEMBERSHIP.cta.href}>
              {MEMBERSHIP.cta.label} <Arrow />
            </a>
          </div>
        </Reveal>

        <Reveal className="learner" delay={120}>
          {/* Two members, side by side across the top of the card. */}
          <div className="learner__figures">
            {POSITIONING.learnerPhotos.map((photo) => (
              <figure className="learner__figure" key={photo.src}>
                <Pic src={photo.src} alt={photo.alt} />
                {photo.caption && <figcaption className="learner__where">{photo.caption}</figcaption>}
                {/* Opposite corner from the caption, so neither has to move. */}
                {photo.href && (
                  <a
                    className="learner__li"
                    href={photo.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${photo.name} on LinkedIn`}
                  >
                    <LinkedInIcon />
                  </a>
                )}
              </figure>
            ))}
          </div>
          <div className="learner__copy">
            <h3 className="h3 learner__title">{POSITIONING.learnerTitle}</h3>
            {/* One want per line, verb in bold - it read as a single 60-word
                paragraph before, which is not how anyone scans a page. */}
            <ul className="wants" role="list">
              {POSITIONING.learnerPoints.map((point) => (
                <li className="want" key={point.lead}>
                  <strong className="want__lead">{point.lead}</strong>{' '}
                  <span className="want__text">{point.text}</span>
                </li>
              ))}
            </ul>
            <p className="learner__kicker">{POSITIONING.kicker}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Case({ item, flip, delay }) {
  return (
    <Reveal className={`case${flip ? ' case--flip' : ''}`} delay={delay}>
      {item.photo && (
        <div className="case__media">
          <Pic src={item.photo} alt={item.photoAlt} />
        </div>
      )}
      <div className="case__body">
        <div className="case__top">
          {item.logo ? (
            <img className="case__logo" src={item.logo} alt={`${item.client} logo`} loading="lazy" />
          ) : (
            <span className="mandate__rule" aria-hidden="true" />
          )}
          <span className={`badge${item.status === 'In progress' ? ' badge--quiet' : ''}`}>
            {item.status}
          </span>
        </div>

        <h3 className="h3 case__client">{item.client}</h3>
        <p className="case__note">{item.note}</p>
        {/* One paragraph per beat - mandate first, then what we did about it. */}
        <div className="case__text">
          {(Array.isArray(item.body) ? item.body : [item.body]).map((para) => (
            <p className="body" key={para}>
              <Rich text={para} />
            </p>
          ))}
        </div>

        {item.metrics && (
        <ul className="case__metrics" role="list">
          {item.metrics.map((m) => (
            <li className="metric" key={m.label}>
              <div className="metric__value">{m.value}</div>
              <div className="metric__label">{m.label}</div>
            </li>
          ))}
        </ul>
        )}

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

/** A live mandate with no photography yet - logo, scope, owner and a link. */
export function ActiveMandate({ item, delay }) {
  return (
    <Reveal className="mandate" delay={delay}>
      <div className="mandate__top">
        {/* No logo yet for a mandate this new - the heading already names it. */}
        {item.logo ? (
          <img className="mandate__logo" src={item.logo} alt={`${item.client} logo`} loading="lazy" />
        ) : (
          <span className="mandate__rule" aria-hidden="true" />
        )}
        <span className={`badge${item.status === 'Active' ? '' : ' badge--quiet'}`}>{item.status}</span>
      </div>
      <h4 className="mandate__client">{item.client}</h4>
      <p className="mandate__type">{item.type}</p>
      <p className="mandate__body">{item.body}</p>
      <div className="mandate__foot">
        <span className="mandate__type-key">{item.status === 'Active' ? 'In delivery' : 'In build'}</span>
        {item.site && (
          <a className="product__link" href={item.site} target="_blank" rel="noreferrer noopener">
            {item.siteLabel} <Arrow />
          </a>
        )}
      </div>
    </Reveal>
  )
}

/**
 * The organisations our members have worked with. Deliberately not its own
 * section - it sits under the case studies as proof, and the caption states
 * precisely what the relationship is so no endorsement is implied.
 */
export function ClientWall() {
  return (
    <Reveal className="clients">
      <div className="clients__head">
        <p className="eyebrow" style={{ margin: 0 }}>
          Organisations our members have worked with
        </p>
        <p className="caption clients__note">
          Arthakram mandates and member engagements. Marks are the property of their owners.
        </p>
      </div>
      <ul className="clients__wall" role="list">
        {CLIENTS.map((c) => (
          <li
            className={`client-tile${c.square ? ' client-tile--sq' : ''}${
              c.fill ? ' client-tile--fill' : ''
            }`}
            key={c.name}
          >
            {c.logo ? (
              <img src={c.logo} alt={c.name} loading="lazy" />
            ) : (
              <span className="client-tile__word">{c.name}</span>
            )}
            {c.status && <span className="client-tile__status">{c.status}</span>}
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

export function Work() {
  return (
    <section className="section" id="work">
      <div className="shell">
        <SectionHead eyebrow="Consulting in action" title="Real mandates, real clients, real numbers.">
          <p className="body">
            Every engagement below was delivered for a paying or partnering organisation by
            named members of the team. The figures are the ones our clients signed off on.
          </p>
        </SectionHead>

        <div className="work-list">
          {WORK.map((item, i) => (
            <Case item={item} key={item.id} flip={i % 2 === 1} delay={i * 90} />
          ))}
        </div>

        <Reveal className="mandates__head">
          <h3 className="h3">Running right now</h3>
          <p className="caption" style={{ margin: 0, maxWidth: '52ch' }}>
            Two mandates are in delivery as this page goes up.
          </p>
        </Reveal>
        <Stagger className="mandates" step={90}>
          {WORK_ACTIVE.map((item) => (
            <ActiveMandate item={item} key={item.id} />
          ))}
        </Stagger>

        <ClientWall />
      </div>
    </section>
  )
}

export function Breakdowns() {
  return (
    <section className="section section--blush" id="breakdowns">
      <div className="shell">
        <SectionHead
          eyebrow="Product breakdowns"
          title="We take products apart to learn how they were put together."
        >
          <p className="body">
            Thirty-plus teardowns across quick commerce, fintech, mobility, edtech, FMCG and
            public health. Each one produces a written thesis the whole team can argue with.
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
        <a className="btn btn--ghost" href="#recognition">
          What we do with them <Arrow />
        </a>
      </div>
    </section>
  )
}

export function Competitions() {
  return (
    <section className="section" id="competitions">
      <div className="shell">
        <SectionHead
          eyebrow="Recognition"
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
export function Monogram({ name }) {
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

/**
 * The mentor roster reads as an editorial list rather than six identical cards:
 * a numbered row each, one consistent portrait size, the organisation's own
 * mark next to the role, and the subject they actually taught. No mentor is
 * ranked above another, because no source ranks them.
 */
export function Mentors({ level = 2, items = MENTORS, more = null }) {
  return (
    <section className="section section--ink" id="mentors">
      <div className="shell">
        <SectionHead
          level={level}
          eyebrow="Mentors & guest lectures"
          title="The people who trained us are the people who do this for a living."
        >
          <p className="body">
            A healthcare CEO, a communication coach, a former BCG consultant, an Expedia
            product manager, an AI architect, and the CBI officer who investigated the Satyam
            fraud. They cover the parts of the job a syllabus does not.
          </p>
        </SectionHead>

        <Stagger className="roster" step={70}>
          {items.map((m, i) => {
            const Tag = m.href ? 'a' : 'div'
            const linkProps = m.href
              ? { href: m.href, target: '_blank', rel: 'noreferrer noopener' }
              : {}
            return (
              <Reveal as={Tag} className="mrow" key={m.name} {...linkProps}>
                <span className="mrow__no" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <span
                  className={`mrow__media${m.photo ? '' : ' mrow__media--mono'}${
                    m.fit === 'photo' ? ' mrow__media--photo' : ''
                  }`}
                >
                  {m.photo ? (
                    <Pic src={m.photo} ext={m.fit === 'photo' ? 'jpg' : 'webp'} alt={m.name} />
                  ) : (
                    <Monogram name={m.name} />
                  )}
                </span>

                <span className="mrow__body">
                  <span className="mrow__topline">
                    <span className="mrow__name">{m.name}</span>
                    {m.kind && <span className="mrow__kind">{m.kind}</span>}
                  </span>

                  <span className="mrow__roleline">
                    {m.company?.logo && (
                      <span className={`mrow__mark${m.company.crest ? ' mrow__mark--crest' : ''}`}>
                        <img src={m.company.logo} alt={m.company.name} loading="lazy" />
                      </span>
                    )}
                    <span className="mrow__role">{m.role}</span>
                  </span>

                  {m.topic && (
                    <span className="mrow__topic">
                      <span className="mrow__topic-key">Taught us</span>
                      {m.topic}
                    </span>
                  )}

                  <span className="mrow__text">{m.body}</span>

                  {m.href && (
                    <span className="mrow__link">
                      Profile <Arrow />
                    </span>
                  )}
                </span>
              </Reveal>
            )
          })}
        </Stagger>
        {more}
      </div>
    </section>
  )
}

/**
 * LXOS gets the long treatment: it is the one going campus-wide, so the page
 * shows what is actually inside it - the nine modules and the four-role
 * permission matrix - rather than a paragraph and a screenshot.
 *
 * The orange panel carries only the headline block. Modules, roles and build
 * notes sit on Paper underneath, so extending this section does not turn the
 * page's rationed 22% of Ember into half the screen.
 */
export function Flagship({ p, level = 3 }) {
  // On the products index this block sits under a page h1; on its own product
  // page it *is* the h1.
  const Name = level === 1 ? 'h1' : 'h3'
  return (
    <div className="lx">
      <Reveal className="lx__panel">
        <div className="lx__grid">
          <div className="lx__copy">
            <div className="lx__id">
              <p className="lx__eyebrow">Flagship product</p>
              <span className="badge">{p.status}</span>
            </div>
            <Name className="h2 lx__name">{p.name}</Name>
            <p className="lx__tag">{p.tag}</p>
            <p className="lx__body">{p.body}</p>
            <Tags items={[p.category, ...p.tags]} className="tags--on-ember" />

            {p.note && <p className="product__note">{p.note}</p>}

            {p.endorsements && (
              <div className="product__endorsements" aria-label="LXOS rollout endorsements">
                <span>Campus rollout endorsed by</span>
                <div className="product__endorser-list">
                  {p.endorsements.map((endorser) => {
                    const Tag = endorser.href ? 'a' : 'span'
                    const linkProps = endorser.href
                      ? {
                          href: endorser.href,
                          target: '_blank',
                          rel: 'noreferrer noopener',
                          'aria-label': `${endorser.name} on LinkedIn`,
                        }
                      : {}
                    return (
                      <Tag className="product__endorser" key={endorser.name} {...linkProps}>
                        <img src={endorser.photo} alt={endorser.name} />
                        {endorser.name}
                        {endorser.href && (
                          <span className="product__endorser-li" aria-hidden="true">
                            <LinkedInIcon />
                          </span>
                        )}
                      </Tag>
                    )
                  })}
                </div>
              </div>
            )}

            {p.builder && <Builder builder={p.builder} />}

            <div className="product__links">
              {p.site && (
                <a className="btn btn--on-ink" href={p.site} target="_blank" rel="noreferrer noopener">
                  Open LXOS <Arrow />
                </a>
              )}
              {p.repo && (
                <a className="btn btn--ghost btn--on-ember" href={p.repo} target="_blank" rel="noreferrer noopener">
                  Source
                </a>
              )}
            </div>
          </div>

          <div className="lx__shots">
            <figure className="shotframe shotframe--lg">
              <Pic src={p.shot} alt={p.shotAlt} />
            </figure>
            <div className="shotstrip">
              {p.gallery.map((g) => (
                <figure className="shotframe" key={g.src}>
                  <Pic src={g.src} alt={g.alt} />
                </figure>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <div className="lx__facets">
        <Reveal className="soft-panel">
          <p className="eyebrow">What ships in it</p>
          <ol className="modules" role="list">
            {p.modules.map((m, i) => (
              <li className="module" key={m.name}>
                <span className="module__no" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="module__name">{m.name}</span>
                <span className="module__text">{m.text}</span>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="soft-panel" delay={110}>
          <p className="eyebrow">Who can do what</p>
          <ul className="roles" role="list">
            {p.roles.map((r) => (
              <li className="role" key={r.name}>
                <span className="role__name">{r.name}</span>
                <span className="role__text">{r.text}</span>
              </li>
            ))}
          </ul>
          <p className="caption roles__note">
            One permission matrix, enforced in middleware - so a role is defined once rather
            than re-checked on every page.
          </p>
        </Reveal>
      </div>

      <Reveal>
        <BuildNotes build={p.build} tone="bnotes--wide" />
      </Reveal>
    </div>
  )
}

export function Products() {
  const [featured, ...rest] = PRODUCTS
  return (
    <section className="section" id="products">
      <div className="shell">
        <SectionHead eyebrow="What we ship" title="We build our own products, not just decks about them.">
          <p className="body">
            A team that only writes strategy never finds out where its strategy was wrong.
            These are ours - shipped, linked, and open to inspection. Each one carries its
            build notes, taken from the repository rather than written for the page.
          </p>
        </SectionHead>

        <Flagship p={featured} />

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
                <span className="badge badge--quiet">{p.category}</span>
              </div>
              <p className="product__body">{p.body}</p>
              {p.tagline && <p className="product__tagline">{p.tagline}</p>}
              {p.builder && <Builder builder={p.builder} />}
              <Tags items={p.tags} />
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
              <BuildNotes build={p.build} />
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/** Distinct values of one field, in the order the data lists them. */
const distinct = (items, key) => [...new Set(items.map((i) => i[key]).filter(Boolean))]

/**
 * A row of filter chips. `value` is the current selection; the first chip is
 * always the "everything" option, so there is no state in which nothing shows.
 * Buttons rather than links: this changes what is on screen, it does not
 * navigate, and `aria-pressed` says which one is on.
 */
export function FilterRow({ label, options, value, onChange, counts }) {
  return (
    <div className="filters__row">
      <span className="filters__label">{label}</span>
      <ul className="filters__list" role="list">
        {options.map((option) => {
          const n = counts?.[option]
          // A chip that would return nothing is disabled rather than hidden, so
          // the row does not reflow every time the other axis changes.
          const dead = counts != null && !n && option !== value
          return (
            <li key={option}>
              <button
                type="button"
                className="chip"
                data-on={option === value}
                aria-pressed={option === value}
                disabled={dead}
                onClick={() => onChange(option)}
              >
                {option}
                {n != null && <span className="chip__n">{n}</span>}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

const ALL = 'All'

export function Blogs() {
  // Two axes, because the pieces differ on two axes: what kind of piece it is,
  // and what sector it is about.
  const [kind, setKind] = useState(ALL)
  const [category, setCategory] = useState(ALL)

  const kinds = [ALL, ...distinct(BLOGS, 'kind')]
  const categories = [ALL, ...distinct(BLOGS, 'category').sort()]

  // Each axis counts against the *other* axis's current selection, so a chip
  // never offers a combination that would come back empty.
  const byKind = kind === ALL ? BLOGS : BLOGS.filter((b) => b.kind === kind)
  const byCategory = category === ALL ? BLOGS : BLOGS.filter((b) => b.category === category)
  const count = (items, key) =>
    Object.fromEntries([
      [ALL, items.length],
      ...distinct(items, key).map((v) => [v, items.filter((i) => i[key] === v).length]),
    ])

  const shown = byKind.filter((b) => category === ALL || b.category === category)
  const cards = shown.filter((b) => b.card)
  const rows = shown.filter((b) => !b.card)
  const filtered = kind !== ALL || category !== ALL

  const clear = () => {
    setKind(ALL)
    setCategory(ALL)
  }

  return (
    <section className="section" id="insights">
      <div className="shell">
        <SectionHead eyebrow="Insights" title="Every breakdown ends in something someone can argue with.">
          <p className="body">
            Long-form teardowns of Indian companies on Medium, and shorter analysis notes from
            our LinkedIn. Each one commits to a position rather than summarising a
            news cycle. Everything here opens on the platform it was published on.
          </p>
        </SectionHead>

        <div className="filters">
          <FilterRow
            label="Type"
            options={kinds}
            value={kind}
            onChange={setKind}
            counts={count(byCategory, 'kind')}
          />
          <FilterRow
            label="Category"
            options={categories}
            value={category}
            onChange={setCategory}
            counts={count(byKind, 'category')}
          />
          <p className="filters__state" role="status">
            {shown.length} of {BLOGS.length} pieces
            {filtered && (
              <button type="button" className="filters__clear" onClick={clear}>
                Clear filters
              </button>
            )}
          </p>
        </div>

        {/* Cards, three across. */}
        {cards.length > 0 && (
        <Stagger className="blogs" step={55}>
          {cards.map((b) => (
            <Reveal
              as="a"
              className="post"
              key={b.title}
              href={b.href}
              target="_blank"
              rel="noreferrer noopener"
            >
              <div className="post__top">
                <span className={`badge${b.kind === 'Field note' ? ' badge--quiet' : ''}`}>
                  {b.kind}
                </span>
                <span className="post__where">{b.where}</span>
              </div>
              <p className="post__cat">{b.category}</p>
              <h3 className="h3 post__title">{b.title}</h3>
              <p className="post__blurb">{b.blurb}</p>
              <Tags items={b.tags} className="tags--sm" />
              <span className="post__foot">
                {b.date && <span className="post__date">{b.date}</span>}
                <span className="post__read">
                  Read <Arrow />
                </span>
              </span>
            </Reveal>
          ))}
        </Stagger>
        )}

        {/* The rest as a vertical list. Same links, less furniture. */}
        {rows.length > 0 && (
        <div className="notes">
          <p className="eyebrow notes__head">
            {cards.length > 0 ? 'More field notes' : 'Field notes'}
          </p>
          <ul className="notes__list" role="list">
            {rows.map((b) => (
              <li key={b.title}>
                <a className="note" href={b.href} target="_blank" rel="noreferrer noopener">
                  <span className="note__title">{b.title}</span>
                  <span className="note__blurb">{b.blurb}</span>
                  <span className="note__meta">
                    <span className="note__cat">{b.category}</span>
                    <span className="note__where">{b.where}</span>
                  </span>
                  <span className="note__arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        )}

        {shown.length === 0 && (
          <p className="filters__empty">
            Nothing published under that combination yet.{' '}
            <button type="button" className="filters__clear" onClick={clear}>
              Show everything
            </button>
          </p>
        )}
      </div>
    </section>
  )
}

export function Endorsements() {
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

export function Member({ person, delay }) {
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

export function Team({ level = 2, items = TEAM, more = null, eyebrow = 'The team', title = 'The people accountable for the work.', children }) {
  return (
    <section className="section section--blush" id="team">
      <div className="shell">
        <SectionHead level={level} eyebrow={eyebrow} title={title}>
          {children ?? (
            <p className="body">
              A flat core team with named owners for product, consulting, research, operations
              and competitions. Every engagement on this page was run by the people below.
            </p>
          )}
        </SectionHead>

        <Stagger className="team" step={55}>
          {items.map((person) => (
            <Member person={person} key={person.name} />
          ))}
        </Stagger>
        {more}
      </div>
    </section>
  )
}

/**
 * The client call to action. This replaced a two-up "Hire the club, or join it"
 * block: putting a recruitment pitch beside the commercial one made both read
 * as optional. Membership now has its own band further down.
 */
export function Partner() {
  return (
    <section className="section" id="partner">
      <div className="shell">
        <Reveal className="track track--accent partner">
          {/* Copy left, scope and inbox right - a full-width paragraph left the
              top-right corner of the card empty, and the reader's first two
              questions ("what do you take on", "who do I write to") are worth
              that space. */}
          <div className="partner__head">
            <div>
              <p className="eyebrow">{PARTNER.eyebrow}</p>
              <h2
                className="h2 track__title"
                style={{ fontSize: 'clamp(1.75rem, 1rem + 2vw, 2.5rem)' }}
              >
                {PARTNER.title}
              </h2>
              <p className="body partner__body">{PARTNER.body}</p>
            </div>

            <div className="partner__rail">
              <p className="eyebrow" style={{ margin: 0 }}>
                Typical mandates
              </p>
              <ul className="partner__scope" role="list">
                {CAPABILITIES.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <a className="partner__mail" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
            </div>
          </div>

          <p className="eyebrow" style={{ margin: '1.75rem 0 0' }}>
            {PARTNER.stepsTitle}
          </p>
          <ol className="track__steps partner__steps">
            {PARTNER.steps.map((s) => (
              <li className="track__step" key={s.label}>
                <span className="track__step-label">{s.label}</span>
                <p className="track__step-text">{s.text}</p>
              </li>
            ))}
          </ol>

          <div className="track__cta">
            <a className="btn" href={PARTNER.cta.href}>
              {PARTNER.cta.label} <Arrow />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Closer() {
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
        {/* "For the 1%" ran here before. It is a recruiting slogan, and the
            closing band is the last thing a prospective client reads. */}
        <h2 className="closer__title">Start with the question.</h2>
        <p className="lede closer__lede">
          Send us the problem in whatever shape it is currently in. One email, a short call,
          and a written scope before anyone commits to anything.
        </p>
        <a className="closer__mail" href={`mailto:${CONTACT.email}`}>
          {CONTACT.email} <Arrow />
        </a>
      </Reveal>
    </section>
  )
}

export function Footer() {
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
            {/* The entity statement, in the order it should be understood: what
                the practice does first, who runs it second. The club's own
                slogan keeps its place here rather than in the hero. */}
            <p className="footer__tag">
              A product and consulting practice that builds digital products, takes on research
              and strategy mandates, and publishes the reasoning behind its work. Run by a
              student-led team at {CONTACT.university}. Turning classroom learnings into
              boardroom impact.
            </p>
          </div>

          <div className="footer__right">
            <nav className="footer__links" aria-label="Footer">
              <a className="footer__link" href="#work">
                Work
              </a>
              <a className="footer__link" href="#products">
                Products
              </a>
              <a className="footer__link" href="#insights">
                Insights
              </a>
              <a className="footer__link" href="#breakdowns">
                Breakdowns
              </a>
              <a className="footer__link" href="#competitions">
                Competition wins
              </a>
              <a className="footer__link" href="#mentors">
                Mentors
              </a>
              <a className="footer__link" href="#team">
                Team
              </a>
              <a className="footer__link" href="#partner">
                Partner with us
              </a>
              <a className="footer__link" href="#join">
                Join Arthakram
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
