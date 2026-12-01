import { Link } from 'react-router-dom'
import { CONTACT, img } from '../content/site'
import { CTABand, Figure, PageHead, SectionHead } from '../components/ui'

export function Contact() {
  return (
    <div className="page">
      <PageHead
        eyebrow="Contact Us"
        title={<>Write, call, or just come.</>}
        lede="A short note about who you are and what you would like to do reaches the school directly. We are a small team and reply as soon as teaching allows."
        crumbs={[{ label: 'Connect With Us' }, { label: 'Contact Us' }]}
      />

      <section className="section shell">
        <div className="contact-grid">
          <div>
            <div className="contact-block" data-reveal>
              <p className="eyebrow">The school</p>
              <h3>Umang, Ganaur</h3>
              <p className="muted">{CONTACT.address}</p>
              <p>
                <a href={CONTACT.maps} target="_blank" rel="noreferrer">
                  Google Maps: 4H5F+2C9, Ganaur ↗
                </a>
              </p>
            </div>

            <div className="contact-block" style={{ marginTop: '1.5rem' }} data-reveal>
              <p className="eyebrow">Direct</p>
              <h3>Talk to a person</h3>
              <p>
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </p>
              <p>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                <br />
                <a href={`mailto:${CONTACT.emailAlt}`}>{CONTACT.emailAlt}</a>
              </p>
            </div>

            <div className="contact-block" style={{ marginTop: '1.5rem' }} data-reveal>
              <p className="eyebrow">Follow the work</p>
              <h3>Social</h3>
              <div className="footer-links" style={{ color: 'var(--ink)' }}>
                {CONTACT.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: 'var(--clay)', textDecoration: 'none' }}
                  >
                    {s.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="stack">
            <Figure
              src={img('campus-road')}
              alt="The tree-lined road to the school"
              caption="The road in, off the Ganaur–Barhi road"
              ratio="square"
            />
            <div className="notice">
              <strong>Visiting</strong>
              Visitors are welcome on school days. It helps to write a day or two ahead so
              someone can meet you, and so we do not interrupt an assembly. See{' '}
              <Link to="/connect/getting-to-umang">getting to Umang</Link>.
            </div>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Other ways in"
        title={<>Not sure who to write to? Start with what you can offer.</>}
        text="Teaching, design, accounts, a van, a few weeks in the holidays — it is all useful."
        primary={{ to: '/connect/volunteer', label: 'Volunteer / collaborate' }}
        secondary={{ to: '/connect/join-us', label: 'Join the team' }}
      />
    </div>
  )
}

export function JoinUs() {
  const qualities = [
    'Interested in analysing school education in a new way',
    'Willing to work out of the box',
    'Capable of reflecting on their own experience, with breadth in their thinking',
    'Believes in team spirit',
    'Interested in reading and writing, with a good command of the language',
  ]

  return (
    <div className="page">
      <PageHead
        eyebrow="Join Us"
        title={<>Teachers who want to learn something new.</>}
        lede="Umang Pathshala practises a different format of education: children find solutions themselves, experience by doing, and learn by understanding. Teachers make that possible."
        crumbs={[{ label: 'Connect With Us' }, { label: 'Join Us' }]}
      />

      <section className="section shell">
        <div className="grid-2">
          <div data-reveal>
            <p className="eyebrow">Who we are looking for</p>
            <h2 style={{ fontSize: 'var(--step-3)' }}>We are always in search of such teachers.</h2>
            <ul className="prose" style={{ paddingLeft: '1.1rem' }}>
              {qualities.map((q) => (
                <li key={q} style={{ marginBottom: '0.7rem' }}>
                  {q}
                </li>
              ))}
            </ul>
            <p className="lede" style={{ marginTop: '1.2rem' }}>
              If you believe you are an enthusiastic teacher who wants to do something new in
              education, mail your CV to{' '}
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> with a short note on why
              this school.
            </p>
          </div>
          <Figure
            src={img('portrait-teacher')}
            alt="A teacher at Umang"
            caption="Teachers here are learners too"
            ratio="tall"
          />
        </div>
      </section>

      <section className="section tone-paper-deep">
        <div className="shell">
          <SectionHead
            eyebrow="Other routes in"
            title="Volunteer, intern, or teach for a while."
            text="The school has been shaped by people who came for a few weeks and stayed for years — and by people who came, helped, and left."
          />
          <div className="cards cards--three" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            <article className="card" data-reveal>
              <span className="card__num">Volunteer</span>
              <h3>Teach in the way you believe</h3>
              <p>
                Email a note on your capabilities, what you would like to contribute, how much
                time you can give, and what you need from the Umang team.
              </p>
            </article>
            <article className="card" data-reveal data-reveal-delay="0.08">
              <span className="card__num">Intern</span>
              <h3>Two weeks minimum</h3>
              <p>
                If you are studying and want to intern at Umang, send an application or
                proposal. The internship period is a minimum of two weeks; we reply as soon as
                we can.
              </p>
            </article>
            <article className="card" data-reveal data-reveal-delay="0.16">
              <span className="card__num">Disha Trust</span>
              <h3>Beyond the school</h3>
              <p>
                You are also welcome to volunteer in Disha Trust’s wider activities — community
                programmes, theatre, health camps and the Rakshera build.
              </p>
            </article>
          </div>
          <div className="hero__actions">
            <a className="btn btn--clay" href={`mailto:${CONTACT.email}`}>
              Email your CV
            </a>
            <Link className="btn btn--ghost" to="/connect/volunteer">
              Volunteer / collaborate
            </Link>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="The Umang teacher"
        title={<>A teacher is not someone who hands out knowledge.</>}
        text="A teacher is a guide who gives children the courage to think, to question and to find new paths."
        primary={{ to: '/umang/philosophy', label: 'Our philosophy' }}
        secondary={{ to: '/connect/contact', label: 'Talk to us' }}
      />
    </div>
  )
}

export function Volunteer() {
  const needs = [
    ['Teaching & learning support', 'Small-group teaching, remedial support, library sessions, exam preparation.'],
    ['Theatre, music & sport', 'Workshops, productions, Kabaddi coaching, Sports Day.'],
    ['Design & communication', 'Photography, film, print, the school magazine, this website.'],
    ['Professional expertise', 'Architecture, construction, law, accounts, fundraising, early childhood curriculum.'],
    ['Partnerships', 'Schools, universities and organisations that want to learn with us or host our students.'],
    ['Material & in-kind', 'Books, computers, tablets, sports equipment, art material, transport.'],
  ]

  return (
    <div className="page">
      <PageHead
        eyebrow="Volunteer / Collaborate"
        title={<>What we need is usually specific.</>}
        lede="Not a vague offer of help — although that is welcome too. Here is what the schools are short of this year, and how to start."
        crumbs={[{ label: 'Connect With Us' }, { label: 'Volunteer / Collaborate' }]}
      />

      <section className="section shell">
        <div className="feature-list">
          {needs.map(([title, text], i) => (
            <article className="feature-row" key={title} data-reveal>
              <span className="feature-row__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section tone-paper-deep">
        <div className="shell grid-2">
          <div data-reveal>
            <p className="eyebrow">How to start</p>
            <h2 style={{ fontSize: 'var(--step-3)' }}>Three steps, no forms to fight.</h2>
            <div className="prose" style={{ marginTop: '1.2rem' }}>
              <ol style={{ paddingLeft: '1.1rem' }}>
                <li style={{ marginBottom: '0.8rem' }}>
                  Write to {CONTACT.email} with what you can offer, how much time you have, and
                  when you are available.
                </li>
                <li style={{ marginBottom: '0.8rem' }}>
                  We will suggest a specific piece of work — a workshop series, a few
                  afternoons a week, a project with a deadline.
                </li>
                <li>
                  Come to Ganaur or Rakshera, meet the children, and start small. Most of our
                  long relationships began with one afternoon.
                </li>
              </ol>
            </div>
            <div className="hero__actions">
              <a className="btn btn--clay" href={`mailto:${CONTACT.email}`}>
                Write to the school
              </a>
              <Link className="btn btn--ghost" to="/connect/getting-to-umang">
                Plan your travel
              </Link>
            </div>
          </div>
          <div className="stack">
            <Figure
              src={img('community-gathering')}
              alt="Children and adults together at a community event"
              caption="Volunteers, parents and children at a school event"
            />
            <div className="notice">
              <strong>Safeguarding</strong>
              Everyone who works with children on campus is briefed on child protection. Separate
              sessions with children and teachers on the POCSO Act are part of the school year.
            </div>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Institutions"
        title={<>Collaborate with us on a programme, not just a visit.</>}
        text="Umang works with universities, foundations and school networks on student agency, teacher training and early childhood practice."
        primary={{ to: '/connect/contact', label: 'Start a conversation' }}
        secondary={{ to: '/umang/schooling-highlights', label: 'Our partnerships' }}
      />
    </div>
  )
}

export function GettingHere() {
  const routes = [
    {
      mode: 'By road',
      text: 'Umang is between Delhi and Panipat on NH 1 (Delhi–Jammu road). The precise location is Lalagarhi village, 1 km off the highway at Bari village. Coming from Delhi towards Panipat, pass Murthal (the dhabas) and get off the highway at Bari village about 10 km after the toll plaza, then turn towards Lalagarhi. Lalagarhi is 3 km from Bari on the Ganaur–Bari road.',
    },
    {
      mode: 'By bus',
      text: 'Buses from Delhi (Route: Delhi > Panipat > Ambala > Chandigarh) leave every 5–10 minutes from ISBT Kashmiri Gate — non-AC, deluxe and ordinary. The journey takes 60–90 minutes and terminates at Ganaur; take an auto or e-rickshaw to Lalagarhi, 2 km from Ganaur.',
    },
    {
      mode: 'By train',
      text: 'The most appropriate station is Ganaur, Sonipat. Several local trains run from Delhi. Timetables and fares: indianrail.gov.in.',
    },
    {
      mode: 'By air',
      text: 'The nearest airport is IGI, New Delhi. From there, take a taxi to Ganaur (roughly 70 km), or a train from Delhi to Ganaur.',
    },
  ]

  return (
    <div className="page">
      <PageHead
        eyebrow="Getting to Umang"
        title={<>Seventy kilometres north of Delhi, one turn off the highway.</>}
        lede="Umang is in Lalagarhi village, just off NH 1 at Bari, near Ganaur in Sonipat district. The Rakshera campus is further north, in Samalkha block, Panipat district."
        crumbs={[{ label: 'Connect With Us' }, { label: 'Getting to Umang' }]}
      />

      <section className="section shell">
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div>
            <dl style={{ margin: 0 }}>
              {routes.map((route) => (
                <div className="travel-step" key={route.mode} data-reveal>
                  <dt>{route.mode}</dt>
                  <dd>{route.text}</dd>
                </div>
              ))}
            </dl>
            <div className="notice" style={{ marginTop: '1.5rem' }}>
              <strong>Address & map code</strong>
              {CONTACT.address}
              <br />
              Google Maps plus code: 4H5F+2C9 ·{' '}
              <a href={CONTACT.maps} target="_blank" rel="noreferrer">
                open the map ↗
              </a>
            </div>
          </div>
          <div className="stack">
            <Figure
              src={img('campus-road')}
              alt="The road leading to the school"
              caption="The last stretch, off the Ganaur–Bari road"
              ratio="square"
            />
            <div className="contact-block">
              <h3>Before you travel</h3>
              <p className="muted">
                Call {CONTACT.phone} or write to {CONTACT.email} a day ahead. School days are
                full, and it helps to know when someone can sit with you.
              </p>
              <Link className="text-link" to="/connect/contact">
                Contact the school
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section tone-paper-deep section--tight">
        <div className="shell grid-2">
          <div data-reveal>
            <p className="eyebrow">Rakshera</p>
            <h2 style={{ fontSize: 'var(--step-2)' }}>The new campus</h2>
            <p className="muted">
              The Generation of Change Makers school is in Rakshera, Samalkha block, Panipat
              district — near the villages of Simbalgarh, Ghorhiwala and Baseda. Visits to the
              construction site can be arranged with the team.
            </p>
          </div>
          <div data-reveal data-reveal-delay="0.1">
            <Link className="btn btn--clay" to="/generation-of-change-makers">
              About the Rakshera school
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
