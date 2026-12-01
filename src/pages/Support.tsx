import { Link } from 'react-router-dom'
import { CONTACT, img } from '../content/site'
import { CopyRow, Figure, PageHead, Progress, Quote, SectionHead } from '../components/ui'

const OPTIONS = [
  {
    label: 'Adopt a Child',
    amount: '₹1,000 / month',
    amountAlt: 'or ₹12,000 a year',
    title: 'Support one child’s schooling — and become a member of Disha Trust.',
    text: 'A recurring contribution covers a child’s learning materials, a share of a teacher’s time, and the running costs that fees do not cover.',
    points: [
      '₹1,000 per month, or ₹12,000 annually',
      'Becomes a member of Disha Trust',
      'Can be directed to a school or left to where it is needed most',
    ],
    feature: true,
  },
  {
    label: 'Trustee Role',
    amount: '₹1,00,000',
    title: 'Explore a trustee role in the trust.',
    text: 'A contribution of ₹1,00,000 or more can be considered for a trustee position, subject to Disha Trust’s governing rules and formal approval by the existing board.',
    points: [
      'Subject to governing rules and formal approval',
      'Not automatic — the board decides',
      'Write to us before transferring if this is your intention',
    ],
  },
  {
    label: 'One-time donation',
    amount: 'Any amount',
    title: 'Give once, where it is needed most.',
    text: 'One-time gifts fund classrooms at the kilns, learning kits, teacher stipends, the Rakshera build and the everyday costs of running three schools.',
    points: [
      'Any amount, by bank transfer',
      'Tell us if you want it earmarked',
      'We will confirm receipt and use',
    ],
  },
  {
    label: 'Non-financial',
    amount: 'Time & expertise',
    title: 'Give what money cannot buy.',
    text: 'Teaching, theatre, sport, library work, translation, design, architecture, construction advice, fundraising, or a few weeks as an intern.',
    points: [
      'Teach, coach, or run a workshop',
      'Professional help: design, law, accounts, construction',
      'Partnerships and institutional support',
    ],
  },
]

export function Support() {
  return (
    <div className="page">
      <PageHead
        eyebrow="Support Us"
        title={
          <>
            ₹40 lakh by March 2027 builds the first
            <br />
            classrooms in Rakshera.
          </>
        }
        lede="Umang runs on contributions from parents, well-wishers and institutions. Paying capacity is never a criterion for admission, and no child is turned away for want of money — which means the gap is ours to close, together."
        crumbs={[{ label: 'Support Us' }]}
      />

      <section className="section shell">
        <div className="give-grid">
          <div data-reveal>
            <p className="eyebrow">Current appeal</p>
            <h2 style={{ fontSize: 'var(--step-3)' }}>
              Generation of Change Makers, Rakshera.
            </h2>
            <p className="lede" style={{ marginTop: '1.2rem' }}>
              Nursery to Grade 2 opening April 2027, growing to Grade 12, with a Community
              Learning and Resource Centre for the village. Land is secured, the boundary wall
              is complete, CLU permission is in hand and the architect is finalised.
            </p>
            <Progress
              value={75}
              label={
                <>
                  <span>₹30 lakh invested to date</span>
                  <span>₹40 lakh target · March 2027</span>
                </>
              }
            />
            <div className="hero__actions">
              <Link className="btn btn--clay" to="/generation-of-change-makers">
                See the project
              </Link>
              <a className="btn btn--ghost" href={CONTACT.form} target="_blank" rel="noreferrer">
                Registration form ↗
              </a>
            </div>
          </div>
          <Figure
            src={img('campus-road')}
            alt="The road leading to the Rakshera school site"
            caption="The road in"
            ratio="tall"
          />
        </div>
      </section>

      <section className="section tone-paper-deep">
        <div className="shell">
          <SectionHead
            eyebrow="Ways to give"
            title="Four contribution options."
            text="All contributions are made by bank transfer to Disha Trust. There is no online payment gateway on this site, and we do not use QR codes — please transfer using the details below and keep the reference."
          />
          <div className="give-grid" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            <div className="stack" style={{ display: 'grid', gap: '1.25rem' }}>
              {OPTIONS.map((option) => (
                <article
                  className={`give-card${option.feature ? ' give-card--feature' : ''}`}
                  key={option.label}
                  data-reveal
                >
                  <span className="give-card__label">{option.label}</span>
                  <span className="give-card__amount">{option.amount}</span>
                  {option.amountAlt && (
                    <span className="give-card__label" style={{ marginTop: '-0.4rem' }}>
                      {option.amountAlt}
                    </span>
                  )}
                  <h3>{option.title}</h3>
                  <p>{option.text}</p>
                  <ul>
                    {option.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div data-reveal data-reveal-delay="0.1">
              <div className="bank">
                <p className="eyebrow" style={{ margin: 0 }}>
                  Bank details
                </p>
                <CopyRow label="Bank" value="Karnataka Bank" />
                <CopyRow label="Account name" value="Disha Trust" />
                <CopyRow label="Account number" value="2702000100020101" />
                <CopyRow label="IFSC" value="KARB0000270" />
                <p className="small muted" style={{ marginTop: '0.6rem' }}>
                  Please transfer in Indian Rupees. If you are giving from outside India, write
                  to us first and we will share the correct process with you.
                </p>
              </div>

              <div className="notice" style={{ marginTop: '1.25rem' }}>
                <strong>After you transfer</strong>
                Send us a short note at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>{' '}
                with the amount, date and the name you would like on the receipt. If you are
                joining the Adopt a Child campaign or exploring a trustee role, please register
                through the form so we have your details on record.
                <div className="hero__actions">
                  <a
                    className="btn btn--clay"
                    href={CONTACT.form}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open registration form ↗
                  </a>
                </div>
              </div>

              <div className="bank" style={{ marginTop: '1.25rem' }}>
                <p className="eyebrow" style={{ margin: 0 }}>
                  Not sure where to give?
                </p>
                <p className="small muted">
                  Write to us and we will tell you honestly what is short this month — a
                  teacher’s stipend, learning kits, or cement for the Rakshera classrooms.
                </p>
                <p className="small">
                  <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
                  <br />
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section shell">
        <SectionHead
          eyebrow="How it makes a difference"
          title="What your contribution actually pays for."
        />
        <div className="feature-list" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
          <article className="feature-row" data-reveal>
            <span className="feature-row__num">01</span>
            <h3>Teachers</h3>
            <p>
              Salaries are 75% of running costs and are not market-driven. A small monthly
              contribution is, quite literally, part of a teacher’s salary.
            </p>
          </article>
          <article className="feature-row" data-reveal>
            <span className="feature-row__num">02</span>
            <h3>Learning materials</h3>
            <p>
              Books, stationery and uniforms free for every child at the pathshalas; library
              books, art material and computers at the schools.
            </p>
          </article>
          <article className="feature-row" data-reveal>
            <span className="feature-row__num">03</span>
            <h3>Classrooms</h3>
            <p>
              The first built classroom at Hanuman Bhatta opened in March 2026. Many
              pathshalas still meet under the sky through sun, cold and rain.
            </p>
          </article>
          <article className="feature-row" data-reveal>
            <span className="feature-row__num">04</span>
            <h3>The Rakshera build</h3>
            <p>
              The first six classrooms of a school planned as a community hub for four
              villages, and the learning centre that stays open to everyone.
            </p>
          </article>
        </div>
      </section>

      <section className="section tone-forest">
        <div className="shell grid-2" style={{ alignItems: 'center' }}>
          <Quote
            text="We are grateful to all our friends around the world who have supported us so willingly over the years with money, time, books, equipment and encouragement."
            by="Disha Trust, on its community of supporters"
            big
          />
          <div className="prose" data-reveal>
            <p>
              Disha Trust is a public charitable trust registered in 2012. Its financial
              philosophy is simple: keep the school small, keep the teacher-to-student ratio
              high, keep costs down, and never let a family’s income decide a child’s
              schooling.
            </p>
            <p>
              Donations fund the annual shortfall between what parents can contribute and what
              the schools cost to run — and every classroom we build.
            </p>
            <p className="small" style={{ color: '#a9b6a5' }}>
              Registration and compliance documents are available on request. Write to us.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
