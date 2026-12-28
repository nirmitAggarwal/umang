import { Link } from 'react-router-dom'
import { CONTACT, img } from '../content/site'
import { SCHOOLS, HIGHLIGHTS } from '../content/umang'
import { GOCM_FACTS } from '../content/gocm'
import { CTABand, Figure, Marquee, Quote, SectionHead, Stats } from '../components/ui'
import { RoadJourney } from '../components/RoadJourney'

const DIFFERENT = [
  {
    num: '01',
    title: 'Every child and every teacher has one vote',
    text: 'Student council elections, daily assembly, committees and a School Management Committee with elected parents. Democracy is the timetable, not a lesson.',
  },
  {
    num: '02',
    title: 'No bells, no ranking, no punishment',
    text: 'Children work in study groups by pace rather than by age. Nobody is a weak student; there is no reward or competition attached to learning.',
  },
  {
    num: '03',
    title: 'The community builds the school',
    text: 'Parents contribute what they can, help build classrooms at the kilns, and sit in the rooms where decisions are made.',
  },
  {
    num: '04',
    title: 'The school goes to the child',
    text: 'Where families migrate for work, Umang takes the classroom to the kiln — and keeps it running through the migration cycle.',
  },
]

const PLANS = [
  {
    when: '2026–27',
    title: 'A school rising in Rakshera',
    text: 'Build the early years block of a community-led democratic school in Panipat district, beginning with six classrooms.',
    to: '/generation-of-change-makers',
  },
  {
    when: 'Ongoing',
    title: 'More pathshalas, fewer open skies',
    text: 'Open Maati Pathshalas near more brick kiln communities, and build classrooms for those still meeting under the sky.',
    to: '/umang/our-work',
  },
  {
    when: 'Ongoing',
    title: 'A library and an after-school programme',
    text: 'A community library, learning support and sport for village children — including those in government schools.',
    to: '/umang/future-plans',
  },
]

const PARTNERS = [
  'Akanksha Foundation',
  'The Circle',
  'The Agency Collective',
  'Learning Initiatives for India',
  'Ashoka University',
  'Jindal Institute of Behavioural Sciences',
  'Varitra Foundation',
  'Claylab',
  'Self Reliant India',
  'Haryana Shiksha Manch',
]

export function Home() {
  return (
    <div className="page">
      <section className="hero hero--bleed hero--painting">
        <img
          className="hero__bg"
          src={img('hero-tree-painting')}
          alt="A painting of a large green tree with four children beneath it, lettered U, M, A and N, surrounded by doves, a globe and an Indian tricolour ribbon"
        />
        <div className="shell">
          <p className="eyebrow" data-reveal>
            Ganaur, Sonipat · Working since 2012
          </p>
          <h1 className="hero__title" data-reveal data-reveal-delay="0.05">
            Every child a <em>choice</em>,
            <br />
            every child a <em>voice</em>.
          </h1>
          <div className="hero__intro">
            <div>
              <p className="hero__lede" data-reveal data-reveal-delay="0.15">
                Umang is an alternative education school where democratic values are not taught
                but practised — in classrooms, in elections, in the garden, and in the villages
                around us.
              </p>
              <div className="hero__actions" data-reveal data-reveal-delay="0.2">
                <Link className="btn btn--clay" to="/support">
                  Support Umang
                </Link>
                <Link className="btn btn--ghost" to="/umang/history">
                  Our journey
                </Link>
              </div>
            </div>
            <figure className="hero__photo" data-reveal data-reveal-delay="0.22">
              <img
                src={img('tree-students')}
                alt="Children sitting among the branches of a large leafy tree, with more children standing below and backpacks resting at its base"
              />
            </figure>
          </div>
          <dl className="hero__meta" data-reveal data-reveal-delay="0.28">
            <div>
              <dt>Students</dt>
              <dd>130 across three schools</dd>
            </div>
            <div>
              <dt>Teachers & volunteers</dt>
              <dd>7 full-time, 4 volunteers</dd>
            </div>
            <div>
              <dt>At the brick kilns</dt>
              <dd>~350 children, 10 pathshalas</dd>
            </div>
          </dl>
        </div>
      </section>

      <Marquee
        items={['Equity', 'Justice', 'Dignity', 'Freedom', 'Love', 'Learning by doing']}
        infinite
      />

      <section className="section">
        <div className="shell lead-block">
          <div className="lead-block__label" data-reveal>
            <p className="eyebrow">Who we are</p>
          </div>
          <div>
            <p className="big-statement" data-reveal>
              A school should not ask children to leave their lives at the gate. Ours begins
              with them — their village, their work, their questions.
            </p>
            <div className="grid-2" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
              <div className="prose" data-reveal>
                <p>
                  Disha Trust started in 2012 with 32 children and two teachers in an
                  orphanage in Ganaur, and with one question: how can education become
                  meaningful, accessible and dignified for children whose circumstances keep
                  them at the margins?
                </p>
                <p>
                  That question grew into Umang — a school willing to experiment with
                  child-centred, participatory ways of learning, and later into Maati
                  Pathshalas at brick kilns, early learning centres in villages and a
                  childcare centre at Ashoka University.
                </p>
                <p>
                  Today Umang runs three schools, a network of pathshalas for children of
                  migrant workers, and community programmes in Rakshera, Panipat — one
                  connected ecosystem, from a child’s first years to their first job.
                </p>
              </div>
              <div data-reveal data-reveal-delay="0.1">
                <Figure
                  src={img('classroom-feet')}
                  alt="Children and adults seated in a circle on a red floor with the soles of their feet meeting in the centre, a blackboard behind them"
                  caption="Learning in a circle — no front of the class"
                  ratio="square"
                  className="figure--natural"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <RoadJourney showSummary />

      <section className="section tone-paper-deep">
        <div className="shell">
          <SectionHead
            eyebrow="What makes Umang different"
            title={
              <>
                Four things you will not find
                <br />
                in most Indian schools.
              </>
            }
            text="Not innovations imported from a report. Practices that have survived fifteen years of children, parents and teachers testing them."
          />

          <div className="feature-list" style={{ marginTop: 'clamp(2rem, 4vw, 3.5rem)' }}>
            {DIFFERENT.map((item) => (
              <article className="feature-row" key={item.num} data-reveal>
                <span className="feature-row__num">{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Impact"
            title="Small schools. Wide reach."
            text="Numbers from the school year 2025–26, reported by Disha Trust."
          />
          <div style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            <Stats
              items={[
                { value: '~350', label: 'Children learning at brick kilns' },
                { value: '10', label: 'Maati Pathshalas, most open-air' },
                { value: '17', label: 'Brick kilns reached' },
                { value: '120+', label: 'Children in early learning programmes' },
              ]}
            />
          </div>
          <div className="grid-2" style={{ marginTop: 'clamp(2rem, 4vw, 3.5rem)' }}>
            <div data-reveal>
              <Figure
                src={img('learning-at-kiln')}
                alt="Children writing in notebooks at a learning session near a brick kiln"
                caption="A Maati Pathshala beside the kiln, where families live and work"
              />
            </div>
            <div className="prose" data-reveal data-reveal-delay="0.1">
              <h3 style={{ marginTop: 0 }}>Where the numbers come from</h3>
              <p>
                Families who work at Haryana’s brick kilns migrate for eight to nine months a
                year. Their children live far from government schools, often lack the
                documents needed to enrol, and face discrimination when they do.
              </p>
              <p>
                Maati Pathshalas bring learning to where these children live: built with
                parents from mud and local materials, beside the kiln, on an academic year
                that follows the migration cycle.
              </p>
              <Link className="text-link" to="/umang/out-of-school-classes">
                Read the out-of-school story
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--edge">
        <div className="shell">
          <SectionHead
            eyebrow="Our schools"
            title="Three schools, one idea."
            text="Different economics, different communities, the same democratic practice."
          />
          <div className="grid-3" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            {SCHOOLS.map((school, i) => (
              <Link
                className="media-card"
                to={school.slug}
                key={school.slug}
                data-reveal
                data-reveal-delay={String(i * 0.08)}
              >
                <img src={img(school.image)} alt={school.name} loading="lazy" />
                <span className="media-card__meta">{school.students}</span>
                <h3>{school.name}</h3>
                <p>{school.summary}</p>
                <span className="text-link">Visit the school</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section tone-forest">
        <div className="shell">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div data-reveal>
              <p className="eyebrow">Schooling highlights</p>
              <h2>Democracy, practised every day.</h2>
              <p className="lede" style={{ marginTop: '1.2rem' }}>
                Elections with ballot boxes and an opposition. Partnerships that carry the
                practice to other schools. Parents who build classrooms. A Bal Panchayat where
                children take their voice into the village.
              </p>
              <div className="hero__actions">
                <Link className="btn btn--clay" to="/umang/schooling-highlights">
                  Explore the practices
                </Link>
              </div>
            </div>
            <div className="collage collage--offset" style={{ alignItems: 'start' }}>
              <Figure
                src={img('election-board')}
                alt="Children in red school shirts beside a colourful handmade sign that reads Students Council Election"
                ratio="square"
                className="figure--natural"
                caption="One child, one vote"
              />
              <Figure
                src={img('cast-your-vote')}
                alt="Four children in red school shirts smiling in front of a hand-painted Cast Your election backdrop, two of them showing fingers marked with ink"
                ratio="square"
                caption="Inked fingers, real mandates"
              />
            </div>
          </div>

          <div className="feature-list" style={{ marginTop: 'clamp(2.5rem, 5vw, 4rem)' }}>
            {HIGHLIGHTS.map((h) => (
              <article className="feature-row" key={h.slug} data-reveal>
                <span className="feature-row__num">{h.num}</span>
                <h3>{h.title}</h3>
                <p>{h.lede}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--edge">
        <div className="shell">
          <SectionHead
            eyebrow="Partners"
            title="Learning alongside."
            text="Schools, universities and networks that strengthen practice and take it beyond Umang."
          />
          <ul className="partner-tiles">
            {PARTNERS.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Change Makers spotlight */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="shell">
          <div className="split-heading">
            <div data-reveal>
              <p className="eyebrow">Featured initiative · Rakshera, Panipat</p>
              <h2>Generation of Change Makers</h2>
            </div>
            <p className="lede" data-reveal data-reveal-delay="0.1">
              Haryana’s first community-led democratic school: a campus taking shape in
              Rakshera, opening in April 2027 with Nursery to Grade 2, and growing to Grade 12.
            </p>
          </div>
        </div>

        <div style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }} data-reveal>
          <div className="frame" style={{ maxHeight: '70vh', overflow: 'hidden' }}>
            <img
              src={img('meadow-assembly')}
              alt="A child speaking into a microphone at a desk while children sit on the grass in a wide circle around him, with tall hedges behind"
              style={{ width: '100%', height: 'clamp(320px, 60vh, 620px)', objectFit: 'cover', objectPosition: '50% 80%' }}
            />
          </div>
        </div>

        <div className="shell" style={{ marginTop: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
          <div className="gocm-facts" style={{ color: 'var(--ink)' }}>
            {GOCM_FACTS.map((f) => (
              <div className="gocm-fact" key={f.label} style={{ borderColor: 'rgba(231,123,90,0.4)' }}>
                <strong>{f.value}</strong>
                <span style={{ color: 'var(--ink-faint)' }}>{f.label}</span>
              </div>
            ))}
          </div>
          <div className="hero__actions" data-reveal data-reveal-delay="0.1">
            <Link className="btn" to="/generation-of-change-makers">
              Enter the project
            </Link>
            <Link className="btn btn--ghost" to="/support">
              Fund the build
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Voices"
            title="What children say about their own school."
            text="Recorded in Disha Trust’s annual reports. We are collecting more voices from parents, alumni and community members."
          />
          <div className="grid-2" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            <Quote
              text="This election has taught us the value of every voice."
              by="A Umang student · on the council elections"
              big
            />
            <div className="stack" style={{ display: 'grid', gap: '2rem' }}>
              <Quote
                text="My vote was more than a choice; it was a statement of trust and hope."
                by="From a student’s reflection after the elections"
              />
              <Quote
                text="Where a Team Works, Dream Works."
                by="Rakhi, Principal, Umang Haryana"
              />
              <Link className="text-link" to="/umang/testimonials">
                All testimonials
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section tone-paper-deep">
        <div className="shell">
          <SectionHead
            eyebrow="What comes next"
            title="Upcoming plans."
            text="The 2026–27 commitments Disha Trust has set itself, and the school rising in Rakshera."
          />
          <div className="cards cards--three" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            {PLANS.map((plan, i) => (
              <article className="card" key={plan.title} data-reveal data-reveal-delay={String(i * 0.08)}>
                <span className="card__num">{plan.when}</span>
                <h3>{plan.title}</h3>
                <p>{plan.text}</p>
                <Link className="text-link" to={plan.to}>
                  Read more
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <div className="gallery gallery--home">
            {[
              {
                src: 'storytime',
                alt: 'A teacher holding up an illustrated card to a circle of children sitting on grass outdoors',
              },
              {
                src: 'gardeners',
                alt: 'Two children crouching in a garden bed and loosening soil around small plants with hand tools, with an adult and other people behind them',
              },
              {
                src: 'holi',
                alt: 'Two children with faces and clothes covered in pink, orange and yellow powder, one touching the other on the cheek',
              },
              {
                src: 'garden-circle',
                alt: 'A teacher standing beside a small tree on a lawn with a group of children, some holding papers',
              },
              {
                src: 'stage-performance',
                alt: 'Children in red kurtas and white sashes on a stage, one lifted above the others with a raised fist, a projection screen behind them',
              },
              {
                src: 'yumna-track',
                alt: 'A long line of children standing along the edge of a body of water, reflected in the calm surface under a clear sky',
              },
            ].map((photo) => (
              <figure key={photo.src}>
                <img src={img(photo.src)} alt={photo.alt} loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Support our work"
        title={<>The school goes where the children are. Help us keep going.</>}
        text={
          <>
            ₹1,000 a month keeps a child in school. ₹1 crore by March 2027 builds the first
            classrooms in Rakshera. Bank details, membership and volunteering are on the
            support page.
          </>
        }
        primary={{ to: '/support', label: 'Support Umang' }}
        secondary={{ to: '/connect/contact', label: 'Talk to us' }}
      />

      <section className="section section--tight">
        <div className="shell split-heading">
          <div data-reveal>
            <p className="eyebrow">Come and see</p>
            <h2 style={{ fontSize: 'var(--step-3)' }}>
              Umang is 70 km from Delhi, on the Delhi–Panipat road.
            </h2>
          </div>
          <div data-reveal data-reveal-delay="0.1">
            <p className="muted">{CONTACT.address}</p>
            <p className="muted">
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> ·{' '}
              <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            </p>
            <Link className="text-link" to="/connect/getting-to-umang">
              How to get here
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
