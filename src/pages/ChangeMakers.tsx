import { Link } from 'react-router-dom'
import { img } from '../content/site'
import { CAMPUS, GOCM_FACTS, MILESTONES, PARTICIPATE, PILLARS, WHY } from '../content/gocm'
import { CTABand, Figure, Progress, Quote, SectionHead, Stats } from '../components/ui'

export function ChangeMakers() {
  const raised = 30
  const target = 40
  const pct = Math.round((raised / target) * 100)

  return (
    <div className="page">
      {/* hero */}
      <section className="gocm-hero">
        <img
          className="gocm-hero__bg"
          src={img('school-together')}
          alt="Children and teachers of Umang gathered together"
          data-parallax="10"
        />
        <div className="shell gocm-hero__inner">
          <span className="gocm-hero__tag">New initiative · Rakshera, Panipat</span>
          <h1 className="gocm-title">
            Generation of
            <br />
            <em>Change Makers</em>
          </h1>
          <div className="gocm-hero__foot">
            <p className="gocm-hero__lede">
              A community-led democratic school taking shape in Rakshera, Panipat district.
              Nursery to Grade 2 from April 2027, growing to Grade 12 — and a learning centre
              for the whole village.
            </p>
            <div className="gocm-facts">
              {GOCM_FACTS.map((fact) => (
                <div className="gocm-fact" key={fact.label}>
                  <strong>{fact.value}</strong>
                  <span>{fact.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero__actions">
            <Link className="btn btn--clay" to="/support">
              Fund the build
            </Link>
            <Link className="btn btn--ghost" to="/connect/getting-to-umang">
              Visit the site
            </Link>
          </div>
        </div>
      </section>

      {/* why */}
      <section className="section shell">
        <div className="lead-block">
          <div className="lead-block__label">
            <p className="eyebrow">Why a new school</p>
          </div>
          <div>
            <p className="big-statement" data-reveal>
              In the villages around Rakshera, a child’s education still depends on how far
              they live from a school and whether their family can afford not to move.
            </p>
            <div className="prose" style={{ marginTop: 'clamp(1.5rem, 3vw, 2.5rem)' }} data-reveal>
              <p>
                Umang has worked in Ganaur since 2012. In 2024 it began working in Rakshera and
                the neighbouring villages of Simbalgarh, Ghorhiwala and Baseda — first with a
                pre-school taught by women from the village, then with Bal Panchayat, a
                library, sport and learning support.
              </p>
              <p>
                What kept surfacing was the same thing: children arrive at Class 1 without a
                foundation, and girls stop first. A dedicated school, built with the community
                and staying in the village, is the only durable answer we can see.
              </p>
            </div>
          </div>
        </div>

        <div className="cards" style={{ marginTop: 'clamp(2.5rem, 5vw, 4rem)' }}>
          {WHY.map((item, i) => (
            <article className="card" key={item.num} data-reveal data-reveal-delay={String((i % 2) * 0.07)}>
              <span className="card__num">{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* philosophy */}
      <section className="section gocm-band tone-forest">
        <div className="shell">
          <div className="split-heading">
            <div data-reveal>
              <p className="eyebrow">The vision</p>
              <h2>
                A school where the village is in the classroom,
                <br />
                and the classroom is in the village.
              </h2>
            </div>
            <p className="lede" data-reveal data-reveal-delay="0.1">
              Six commitments shaping how the Rakshera school will teach, decide and be built.
            </p>
          </div>

          <div className="grid-3" style={{ marginTop: 'clamp(2rem, 4vw, 3.5rem)' }}>
            {PILLARS.map((pillar, i) => (
              <article className="pillar" key={pillar.num} data-reveal data-reveal-delay={String((i % 3) * 0.07)}>
                <span className="pillar__num">{pillar.num}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>

          <div className="grid-2" style={{ marginTop: 'clamp(2.5rem, 5vw, 4rem)', alignItems: 'center' }}>
            <Figure
              src={img('children-mud')}
              alt="Two small children sitting close together outdoors"
              caption="Rakshera, where the work starts with the youngest"
              clip
            />
            <div>
              <Quote
                text="Learning begins with play, songs and conversation — not with a syllabus."
                by="On the early years approach at Umang"
                big
              />
            </div>
          </div>
        </div>
      </section>

      {/* experiential + democratic */}
      <section className="section shell">
        <div className="grid-2" style={{ alignItems: 'center' }}>
          <div data-reveal>
            <p className="eyebrow">Experiential and democratic learning</p>
            <h2 style={{ fontSize: 'var(--step-3)' }}>
              Children will not be told what democracy is. They will run it.
            </h2>
            <div className="prose" style={{ marginTop: '1.2rem' }}>
              <p>
                Every child and teacher has one vote. A student council, elected by children,
                takes decisions about how subjects are evaluated, how events are run, and how
                the campus is cared for. An opposition is part of the structure, so decisions
                are argued with rather than announced.
              </p>
              <p>
                Learning happens by doing: in the kitchen garden, on the sports ground, at the
                kiln, in the village, on field visits and through projects that take weeks
                rather than periods.
              </p>
              <p>
                There are no bells and no fixed routines. Children work in study groups by pace,
                not by age, and teachers help each child find the method that works for them.
              </p>
            </div>
          </div>
          <div className="collage collage--offset">
            <Figure
              src={img('classroom-circle')}
              alt="Children sitting in a circle on colourful mats"
              caption="A circle is the normal seating plan"
              ratio="square"
            />
            <Figure
              src={img('vote-boxes')}
              alt="Ballot boxes for a student election"
              caption="Elections, every year"
              ratio="square"
            />
          </div>
        </div>
      </section>

      {/* community */}
      <section className="section tone-paper-deep">
        <div className="shell">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div data-reveal>
              <p className="eyebrow">The community</p>
              <h2 style={{ fontSize: 'var(--step-3)' }}>
                Built with Rakshera, not delivered to it.
              </h2>
              <div className="prose" style={{ marginTop: '1.2rem' }}>
                <p>
                  The pre-school in Rakshera is already taught by women from the village, some
                  of whom have been trained by Umang over two years. Parents sit on the
                  committee that takes decisions; villagers helped lay the foundation stone on
                  Bhagat Singh’s birth anniversary in September 2025.
                </p>
                <p>
                  The school is planned as a learning hub for the whole area: children in
                  government schools, young people preparing for work, and adults who want to
                  read, train or play.
                </p>
                <p>
                  The long-term ambition is a village where a child can start at three and
                  finish at eighteen without leaving — and where the school is the reason some
                  of them come back.
                </p>
              </div>
              <Link className="text-link" to="/disha-trust/community-interventions">
                Community-level interventions
              </Link>
            </div>
            <div className="stack">
              <Figure
                src={img('community-gathering')}
                alt="Families gathered together at a community event"
                caption="Rakshera and the surrounding villages"
                ratio="square"
              />
              <div className="notice">
                <strong>Community Learning & Resource Centre</strong>
                A library, digital learning space and training room that stays open to children
                and young people whether or not they study at the school.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* campus */}
      <section className="section gocm-band tone-forest">
        <div className="shell">
          <SectionHead
            eyebrow="The campus"
            title="An environmentally conscious place to learn."
            text="Designed with the architect around shade, water, trees and outdoor learning — built to sit lightly on the land, with local materials and local labour."
          />
          <div className="grid-2" style={{ marginTop: 'clamp(2rem, 4vw, 3.5rem)', alignItems: 'center' }}>
            <div className="feature-list">
              {CAMPUS.map((item) => (
                <article className="feature-row" key={item.title} style={{ gridTemplateColumns: '1fr' }}>
                  <div>
                    <h3 style={{ fontSize: 'var(--step-1)' }}>{item.title}</h3>
                    <p style={{ marginTop: '0.4rem' }}>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="stack">
              <Figure
                src={img('campus-road')}
                alt="A road running along the edge of the school campus"
                caption="Land secured, boundary wall built"
              />
              <Figure
                src={img('campus-mural')}
                alt="A painted mural of a peacock on a school wall"
                caption="A school should look like it belongs to the place"
                ratio="square"
                clip
              />
            </div>
          </div>
        </div>
      </section>

      {/* progress */}
      <section className="section shell">
        <div className="split-heading">
          <div data-reveal>
            <p className="eyebrow">Progress</p>
            <h2>What is already done, and what is next.</h2>
          </div>
          <div data-reveal data-reveal-delay="0.1">
            <p className="muted">
              Approximately ₹30 lakh has been invested in land and site development so far.
              The first construction phase is funded by the current appeal.
            </p>
            <Progress
              value={pct}
              label={
                <>
                  <span>₹30 lakh invested</span>
                  <span>₹1 crore target · March 2027</span>
                </>
              }
            />
          </div>
        </div>

        <div className="milestones" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
          {MILESTONES.map((m) => (
            <article className="milestone" key={m.title} data-reveal>
              <span className="milestone__state" data-done={m.done}>
                {m.state}
              </span>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* participate */}
      <section className="section tone-paper-deep">
        <div className="shell">
          <SectionHead
            eyebrow="Take part"
            title="Four ways into this project."
            text="Money is useful. So is a structural engineer, a librarian, a Kabaddi coach, or a weekend with a paintbrush."
          />
          <div className="cards" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            {PARTICIPATE.map((item, i) => (
              <article className="card" key={item.title} data-reveal data-reveal-delay={String((i % 2) * 0.07)}>
                <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Link className="text-link" to={item.to}>
                  {item.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <Stats
            items={[
              { value: '₹1 Cr', label: 'Target by March 2027' },
              { value: '₹30 L', label: 'Already invested' },
              { value: 'N–2', label: 'Opening grades, April 2027' },
              { value: '12', label: 'Grades in the long term' },
            ]}
          />
        </div>
      </section>

      <CTABand
        eyebrow="Generation of Change Makers"
        title={<>Help build the first six classrooms in Rakshera.</>}
        text="Every contribution goes into construction, teachers and learning materials. Bank details, monthly giving and trustee membership are on the support page."
        primary={{ to: '/support', label: 'Support the school' }}
        secondary={{ to: '/connect/contact', label: 'Talk to us' }}
      />
    </div>
  )
}
