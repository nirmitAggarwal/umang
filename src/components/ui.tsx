import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function PageHead({
  eyebrow,
  title,
  lede,
  crumbs,
}: {
  eyebrow: string
  title: ReactNode
  lede?: ReactNode
  crumbs?: { label: string; to?: string }[]
}) {
  return (
    <header className="page-head">
      <div className="shell">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <p className="eyebrow" data-reveal>{eyebrow}</p>
        <h1 className="page-head__title" data-reveal data-reveal-delay="0.05">
          {title}
        </h1>
        {lede && (
          <p className="lede page-head__lede" data-reveal data-reveal-delay="0.15">
            {lede}
          </p>
        )}
      </div>
    </header>
  )
}

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {items.map((item, i) => (
        <span key={item.label}>
          <span aria-hidden="true"> / </span>
          {item.to && i < items.length - 1 ? (
            <Link to={item.to}>{item.label}</Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}

export function SectionHead({
  eyebrow,
  title,
  text,
  align = 'split',
}: {
  eyebrow?: string
  title: ReactNode
  text?: ReactNode
  align?: 'split' | 'center'
}) {
  return (
    <div
      className={align === 'split' ? 'split-heading' : 'stack'}
      style={align === 'center' ? { textAlign: 'center', maxWidth: '48rem', margin: '0 auto' } : undefined}
    >
      <div data-reveal>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {text && (
        <p className="lede" data-reveal data-reveal-delay="0.1">
          {text}
        </p>
      )}
    </div>
  )
}

export function Figure({
  src,
  alt,
  caption,
  ratio = 'wide',
  className = '',
  parallax,
  clip,
}: {
  src: string
  alt: string
  caption?: ReactNode
  ratio?: 'wide' | 'portrait' | 'square' | 'tall'
  className?: string
  parallax?: number
  clip?: boolean
}) {
  return (
    <figure className={className} data-reveal data-clip={clip ? 'true' : undefined}>
      <div className={`frame frame--${ratio}`}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          data-parallax={parallax}
          style={parallax ? { height: `${100 + parallax}%`, objectFit: 'cover' } : undefined}
        />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="stats" data-reveal>
      {items.map((s) => (
        <div className="stat" key={s.label}>
          <span className="stat__value">{s.value}</span>
          <span className="stat__label">{s.label}</span>
        </div>
      ))}
    </div>
  )
}

export function Quote({
  text,
  by,
  big = false,
}: {
  text: string
  by?: string
  big?: boolean
}) {
  return (
    <figure className={`quote${big ? ' quote--big' : ''}`} data-reveal>
      <blockquote>{text}</blockquote>
      {by && <figcaption>{by}</figcaption>}
    </figure>
  )
}

export function CTABand({
  eyebrow,
  title,
  text,
  primary,
  secondary,
}: {
  eyebrow: string
  title: ReactNode
  text: ReactNode
  primary: { to: string; label: string }
  secondary?: { to: string; label: string }
}) {
  return (
    <section className="cta-band">
      <div className="shell cta-band__grid">
        <div data-reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          <p className="lede" style={{ color: 'rgba(253,242,230,0.85)' }}>
            {text}
          </p>
        </div>
        <div className="cta-band__actions" data-reveal data-reveal-delay="0.1">
          <Link className="btn btn--clay" to={primary.to}>
            {primary.label}
          </Link>
          {secondary && (
            <Link className="btn btn--ghost" to={secondary.to}>
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
      <span className="cta-band__watermark" aria-hidden="true">
        उमंग
      </span>
    </section>
  )
}

export function Progress({ value, label }: { value: number; label?: ReactNode }) {
  return (
    <div className="progress">
      <div className="progress__track">
        <div className="progress__fill" style={{ width: `${Math.min(value, 100)}%` }} />
      </div>
      {label && <p className="progress__label">{label}</p>}
    </div>
  )
}

export function CopyRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="bank__row">
      <span className="bank__key">{label}</span>
      <span className="bank__value">
        {value}{' '}
        <button type="button" className="copy-btn" onClick={copy} aria-live="polite">
          {copied ? 'Copied' : 'Copy'}
        </button>
      </span>
    </div>
  )
}

export function Marquee({
  items,
  infinite = true,
  gap = 2.5,
  delimiter = '•',
}: {
  items: string[]
  infinite?: boolean
  gap?: number | string
  delimiter?: string
}) {
  const track = [...items, ...items, ...items]
  const gapCss = typeof gap === 'number' ? `${gap}rem` : gap
  return (
    <div className={"marquee" + (infinite ? ' marquee--infinite' : '')} aria-hidden="true">
      <div
        className="marquee__track"
        style={{ gap: gapCss }}
      >
        {track.map((item, i) => (
          <span key={i} data-marquee-delim={delimiter}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export function Accordion({ items }: { items: { title: string; body: ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="accordion">
      {items.map((item, i) => (
        <div className="accordion__item" key={item.title}>
          <button
            type="button"
            className="accordion__trigger"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
          >
            {item.title}
          </button>
          {open === i && <div className="accordion__panel">{item.body}</div>}
        </div>
      ))}
    </div>
  )
}
