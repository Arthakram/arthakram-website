import { CONTACT, NAV } from '../data'
import { useActiveSection, useScrolled } from '../hooks'

const IDS = NAV.map((n) => n.id)

export default function Nav() {
  const stuck = useScrolled(20)
  const active = useActiveSection(IDS)

  return (
    <header className="nav" data-stuck={stuck}>
      <nav className="shell nav__inner" aria-label="Main">
        <a className="nav__logo" href="#top" aria-label="Arthakram - home">
          <img src="/brand/arthakram-lockup.svg" alt="Arthakram" width="160" height="34" />
        </a>

        <ul className="nav__links" role="list">
          {NAV.map((item) => (
            <li key={item.id}>
              <a
                className="nav__link"
                href={`#${item.id}`}
                data-active={active === item.id}
                aria-current={active === item.id ? 'true' : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Two doors, top right. "Join us" is quiet by design - it is the second
            audience, and it points at the join band today. When the student site
            exists it becomes an external link and nothing else here changes. */}
        <div className="nav__actions">
          <a className="nav__join" href="#join">
            Join us
          </a>
          <a
            className="btn nav__cta"
            href={`mailto:${CONTACT.email}?subject=Project%20enquiry`}
          >
            Discuss a project
          </a>
        </div>
      </nav>
    </header>
  )
}
