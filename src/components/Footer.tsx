import { Link } from 'react-router-dom'
import { CONTACT, FOOTER_LINKS } from '../content/site'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <div className="footer-logo">
                <img src="/media/umang-logo.png" alt="" loading="lazy" />
              </div>
              <span>Disha Trust</span>
            </div>
            <p className="footer-note">
              An alternative education school practising democratic values to make them a
              lived reality in society. Working with children in Ganaur, Sonipat since 2012.
            </p>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <p className="footer-heading">{group.title}</p>
              <div className="footer-links">
                {group.links.map((link) => (
                  <Link key={link.to} to={link.to}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div>
            <p className="footer-heading">Find us</p>
            <div className="footer-contact">
              <p>
                {CONTACT.address}
                <br />
                <a href={CONTACT.maps} target="_blank" rel="noreferrer">
                  Open in Google Maps ↗
                </a>
              </p>
              <p>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                <br />
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Umang Haryana · Disha Trust</p>
          <div className="footer-social">
            {CONTACT.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </div>
          <p>
            <Link to="/support">Support our work</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
