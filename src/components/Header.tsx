import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV, type NavItem } from '../content/site'

function isSectionActive(pathname: string, item: NavItem) {
  if (item.to) return item.to === '/' ? pathname === '/' : pathname.startsWith(item.to)
  return (item.columns ?? [])
    .flatMap((c) => c.links)
    .some((l) => pathname.startsWith(l.to) && l.to !== '/')
}

function DesktopItem({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const active = isSectionActive(pathname, item)
  const hasMenu = Boolean(item.columns || item.feature)

  useEffect(() => setOpen(false), [pathname])

  if (!hasMenu) {
    return (
      <div className="nav-item">
        <Link
          className={`nav-link${item.featured ? ' nav-link--feature' : ''}`}
          to={item.to ?? '/'}
          data-active={active}
        >
          {item.label}
        </Link>
      </div>
    )
  }

  return (
    <div
      className="nav-item"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <button
        type="button"
        className="nav-link"
        aria-expanded={open}
        aria-haspopup="true"
        data-active={active}
        onClick={() => setOpen((v) => !v)}
      >
        {item.label}
        <span className="nav-caret" aria-hidden="true" />
      </button>

      <div className="mega" data-open={open}>
        {item.columns?.map((column) => (
          <div key={column.title ?? column.links[0].label}>
            {column.title && <p className="mega__title">{column.title}</p>}
            <div className="mega__grid">
              {column.links.map((link) => (
                <Link key={link.to} className="mega__link" to={link.to}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
        {item.feature && (
          <Link className="mega__feature" to={item.feature.to}>
            <img src={item.feature.image} alt="" loading="lazy" />
            <span>{item.feature.kicker}</span>
            <strong>{item.feature.title}</strong>
          </Link>
        )}
      </div>
    </div>
  )
}

function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    setExpanded(null)
    onClose()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div className="mobile-nav" data-open={open} id="mobile-nav">
      <div className="mobile-nav__top">
        {NAV.map((item) => {
          const hasMenu = Boolean(item.columns)
          return (
            <div key={item.label}>
              {hasMenu ? (
                <>
                  <button
                    type="button"
                    className="mobile-nav__link"
                    aria-expanded={expanded === item.label}
                    onClick={() =>
                      setExpanded((v) => (v === item.label ? null : item.label))
                    }
                  >
                    {item.label}
                    <span aria-hidden="true">{expanded === item.label ? '−' : '+'}</span>
                  </button>
                  {expanded === item.label && (
                    <div className="mobile-sub">
                      {item.columns
                        ?.flatMap((c) => c.links)
                        .map((link) => (
                          <Link key={link.to} to={link.to} data-active={pathname === link.to}>
                            {link.label}
                          </Link>
                        ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  className="mobile-nav__link"
                  to={item.to ?? '/'}
                  data-featured={item.featured}
                >
                  {item.label}
                  <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          )
        })}
      </div>
      <div className="mobile-nav__cta">
        <Link className="btn btn--clay" to="/support" onClick={onClose}>
          Support Umang
        </Link>
        <Link className="btn btn--ghost" to="/generation-of-change-makers" onClick={onClose}>
          The Rakshera school
        </Link>
      </div>
    </div>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className="site-header" data-scrolled={scrolled}>
        <div className="shell header-inner">
          <Link className="brand" to="/" aria-label="Umang Haryana — home">
            <span>
              <span className="brand__mark">Umang</span>{' '}
              <span className="brand__deva">उमंग</span>
              <span className="brand__sub">Disha Trust · Ganaur, Haryana</span>
            </span>
          </Link>

          <nav className="nav-desktop" aria-label="Primary">
            {NAV.map((item) => (
              <DesktopItem key={item.label} item={item} />
            ))}
          </nav>

          <div className="header-actions">
            <Link className="btn btn--clay" to="/support">
              Support Us
            </Link>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="nav-toggle__bars" aria-hidden="true" />
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>
      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
