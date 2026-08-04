import { Children, Fragment, cloneElement, isValidElement } from 'react'
import { useCountUp, useReveal } from '../hooks'

/** Wraps content so it fades and rises the first time it enters view. */
export function Reveal({ as: Tag = 'div', delay = 0, className, children, ...rest }) {
  const [ref, shown] = useReveal()
  return (
    <Tag
      ref={ref}
      className={className}
      data-reveal={shown ? 'in' : 'out'}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Staggers the reveal of each direct child by `step` ms. */
export function Stagger({ as: Tag = 'div', step = 70, base = 0, className, children, ...rest }) {
  return (
    <Tag className={className} {...rest}>
      {Children.toArray(children).map((child, i) =>
        isValidElement(child)
          ? cloneElement(child, { key: child.key ?? i, delay: base + i * step })
          : child,
      )}
    </Tag>
  )
}

/** A source-backed figure that counts up when it scrolls into view. */
export function Stat({ value, suffix, label }) {
  const [ref, current] = useCountUp(value)
  return (
    <div className="stat" ref={ref}>
      <div className="stat__value">
        <span>{current}</span>
        <span className="stat__suffix">{suffix}</span>
      </div>
      <div className="stat__label">{label}</div>
    </div>
  )
}

/**
 * Inline emphasis for copy that lives in data.js: `**like this**` becomes a
 * <strong>. Deliberately not a markdown parser and deliberately not
 * dangerouslySetInnerHTML — the only thing the case-study paragraphs need is to
 * mark the figure or the problem inside a sentence, and anything more general
 * would let arbitrary markup into copy that is meant to stay plain text.
 */
export function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}

/**
 * Picture element that prefers webp and falls back to the encoded original.
 * `src` is a path with no extension, e.g. "/team/rishav-dewan".
 */
export function Pic({ src, ext = 'jpg', alt, loading = 'lazy', ...rest }) {
  return (
    <picture>
      <source srcSet={`${src}.webp`} type="image/webp" />
      <img src={`${src}.${ext}`} alt={alt} loading={loading} decoding="async" {...rest} />
    </picture>
  )
}

export function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM2.4 21h5.16V9.5H2.4V21Zm7.74-11.5V21h5.16v-6.2c0-1.64.31-3.22 2.34-3.22 2 0 2.03 1.87 2.03 3.32V21H24v-6.9c0-4.3-.93-6.1-4.5-6.1a4.7 4.7 0 0 0-4.2 2.3h-.06V9.5h-5.1Z" />
    </svg>
  )
}

/* Official platform marks, drawn from each brand's own glyph. */
export function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0Zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.9.419.418.679.816.896 1.378.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03Zm0 3.678a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.846-10.405a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z" />
    </svg>
  )
}

export function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

const SOCIAL_ICONS = {
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  github: GitHubIcon,
}

/**
 * Row of club accounts, always on a single line. The chip carries the
 * platform's own brand fill with a white glyph; the label stays Ink so it keeps
 * its contrast whatever the brand colour is.
 */
export function SocialRow({ items, className = '' }) {
  return (
    <ul className={`socials ${className}`.trim()} role="list">
      {items.map((s) => {
        const Icon = SOCIAL_ICONS[s.id]
        return (
          <li key={s.id}>
            <a
              className={`social social--${s.id}`}
              href={s.href}
              target="_blank"
              rel="noreferrer noopener"
              title={`${s.label} — ${s.handle}`}
              /* The label is hidden by CSS in the inline row and on small
                 screens, so the accessible name cannot depend on it. */
              aria-label={`${s.label} — ${s.handle}`}
            >
              <span className="social__chip">
                <Icon />
              </span>
              <span className="social__label">{s.label}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export function Arrow() {
  return (
    <span className="btn__arrow" aria-hidden="true">
      →
    </span>
  )
}
