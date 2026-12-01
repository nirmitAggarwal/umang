import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV, type NavItem } from '../content/site'

// /umang and /umang/history both render the History page; keep the nav honest
// about which section is current regardless of which URL the visitor used.
const ALIASES: Record<string, string> = {
  '/umang': '/umang/history',
}

function normalise(pathname: string) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return ALIASES[path] ?? path
}

/** Match a URL and its child pages, but never a sibling with a shared prefix. */
function isPathWithin(pathname: string, root: string) {
  return pathname === root || pathname.startsWith(`${root}/`)
}

function isLinkActive(pathname: string, to: string) {
  const target = to === '/umang' ? '/umang/history' : to
  if (target === '/') return pathname === '/'
  return isPathWithin(pathname, target)
}

function isSectionActive(pathname: string, item: NavItem) {
  if (item.to) return isLinkActive(pathname, item.to)
  return (item.columns ?? [])
    .flatMap((column) => column.links)
    .some((link) => isLinkActive(pathname, link.to))
}

const CLOSE_DELAY = 200

function DesktopItem({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const path = normalise(pathname)
  const active = isSectionActive(path, item)
  const hasMenu = Boolean(item.columns || item.feature)

  const wrapRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const closeTimer = useRef<number | null>(null)
  const menuId = `mega-${item.label.toLowerCase().replace(/\s+/g, '-')}`

  const cancelClose = useCallback(() => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }, [])

  const openMenu = useCallback(() => {
    cancelClose()
    setOpen(true)
  }, [cancelClose])

  // The trigger and the panel share one wrapper, so crossing the visual gap
  // between them keeps the pointer inside the hover boundary. A short delay
  // prevents accidental closes while the pointer is still travelling.
  const scheduleClose = useCallback(() => {
    cancelClose()
    closeTimer.current = window.setTimeout(() => {
      closeTimer.current = null
      setOpen(false)
    }, CLOSE_DELAY)
  }, [cancelClose])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => cancelClose, [cancelClose])

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      triggerRef.current?.focus()
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  if (!hasMenu) {
    return (
      <div className="nav-item">
        <Link
          className={`nav-link${item.featured ? ' nav-link--feature' : ''}`}
          to={item.to ?? '/'}
          data-active={active}
          aria-current={active ? 'page' : undefined}
        >
          {item.label}
        </Link>
      </div>
    )
  }

  return (
    <div
      className="nav-item"
      ref={wrapRef}
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false)
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="nav-link"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={menuId}
        data-active={active}
        onClick={() => {
          cancelClose()
          setOpen((value) => !value)
        }}
      >
        {item.label}
        <span className="nav-caret" aria-hidden="true" />
      </button>

      <div className="mega" data-open={open} id={menuId} onMouseEnter={openMenu}>
        {item.columns?.map((column) => (
          <div key={column.title ?? column.links[0].label}>
            {column.title && <p className="mega__title">{column.title}</p>}
            <div className="mega__grid">
              {column.links.map((link) => {
                const linkActive = isLinkActive(path, link.to)
                return (
                  <Link
                    key={link.to}
                    className="mega__link"
                    to={link.to}
                    data-active={linkActive}
                    aria-current={linkActive ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
        {item.feature && (
          <Link className="mega__feature" to={item.feature.to} onClick={() => setOpen(false)}>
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
  const path = normalise(pathname)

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

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div className="mobile-nav" data-open={open} id="mobile-nav">
      <div className="mobile-nav__top">
        {NAV.map((item) => {
          const hasMenu = Boolean(item.columns)
          const active = isSectionActive(path, item)
          return (
            <div key={item.label}>
              {hasMenu ? (
                <>
                  <button
                    type="button"
                    className="mobile-nav__link"
                    data-active={active}
                    aria-expanded={expanded === item.label}
                    onClick={() =>
                      setExpanded((value) => (value === item.label ? null : item.label))
                    }
                  >
                    {item.label}
                    <span aria-hidden="true">{expanded === item.label ? '−' : '+'}</span>
                  </button>
                  {expanded === item.label && (
                    <div className="mobile-sub">
                      {item.columns
                        ?.flatMap((column) => column.links)
                        .map((link) => {
                          const linkActive = isLinkActive(path, link.to)
                          return (
                            <Link
                              key={link.to}
                              to={link.to}
                              data-active={linkActive}
                              aria-current={linkActive ? 'page' : undefined}
                              onClick={onClose}
                            >
                              {link.label}
                            </Link>
                          )
                        })}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  className="mobile-nav__link"
                  to={item.to ?? '/'}
                  data-featured={item.featured}
                  data-active={active}
                  aria-current={active ? 'page' : undefined}
                  onClick={onClose}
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
        <Link
          className="btn btn--ghost"
          to="/generation-of-change-makers"
          onClick={onClose}
        >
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
            <span className="brand__glyph" aria-hidden="true">
              उ
            </span>
            <span className="brand__text">
              <span className="brand__mark">Umang</span>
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
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span className="nav-toggle__bars" aria-hidden="true" />
              <span className="nav-toggle__label">{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </header>
      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
