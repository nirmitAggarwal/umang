import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { img } from '../../content/site'
import { ADVISORS, INTERVENTIONS, THEORY_OF_CHANGE, TRUSTEES, VALUES, type ValueIcon } from '../../content/disha'
import { CTABand, Figure, PageHead, Quote, SectionHead, Stats } from '../../components/ui'

const CRUMB = { label: 'Disha Trust', to: '/disha-trust' }

const VALUE_ICONS: Record<ValueIcon, ReactNode> = {
  equity: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v16" />
      <path d="M5 20h14" />
      <path d="M4 7h16" />
      <path d="M6 7 3 13a3 3 0 0 0 6 0L6 7z" />
      <path d="M18 7l-3 6a3 3 0 0 0 6 0l-3-6z" />
    </svg>
  ),
  justice: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 21h16" />
      <path d="M5 8h14" />
      <path d="M6 21V8" />
      <path d="M12 21V8" />
      <path d="M18 21V8" />
      <path d="M4 8l8-4 8 4" />
    </svg>
  ),
  dignity: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="7" r="3" />
      <path d="M6 21a6 6 0 0 1 12 0" />
    </svg>
  ),
  freedom: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 7.5-1.5" />
      <circle cx="12" cy="16" r="1" />
    </svg>
  ),
  love: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
    </svg>
  ),
}

export function AboutDisha() {
  return (
    <div className="page">
      <PageHead
        eyebrow="The organisation behind Umang"
        title={<>A trust built around one question.</>}
        lede="How can education become meaningful, accessible and dignified for children whose circumstances keep them at the margins? Disha Trust has been working on that question in Ganaur since 2012."
        crumbs={[{ label: 'Disha Trust' }]}
      />

      <section className="section shell">
        <div className="lead-block">
          <div className="lead-block__label" data-reveal>
            <p className="eyebrow">Our story</p>
          </div>
          <div>
            <p className="big-statement" data-reveal>
              An educational, cultural and literary movement.
            </p>
            <div className="prose" style={{ marginTop: 'clamp(1.5rem, 3vw, 2.5rem)' }} data-reveal>
              <p>
                Disha Trust is a not-for-profit public charitable trust established in 2012,
                with the purpose of building a democratic society through innovative
                programmes experimenting with education, culture and literature. Disha
                believes excellent education is the cornerstone of a democratic society.
              </p>
              <p>
                With that motivation, Disha manages Umang, an alternative education school in
                Ganaur, Haryana. Umang has worked since 2012 with students from
                underprivileged sections of society, developing alternative ways of education
                focused on joyful learning in a democratic and equal environment.
              </p>
              <p>
                Developing a happy, healthy and democratic society is impossible without
                education. Umang is not just a school but a centre of self-reliance,
                self-respect and happiness, where children have the freedom to enjoy childhood
                while understanding different aspects of life.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section tone-paper-deep">
        <div className="shell">
          <SectionHead
            eyebrow="How we work"
            title="Three beliefs, held for fifteen years."
            text="They shape every classroom, budget and hiring decision — including the ones that make the accounts harder."
          />
          <div className="cards cards--three" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            <article className="card" data-reveal>
              <span className="card__num">01</span>
              <h3>Children decide together</h3>
              <p>
                Every child and teacher has a vote, from how a subject is evaluated to what
                the school celebrates.
              </p>
            </article>
            <article className="card" data-reveal data-reveal-delay="0.08">
              <span className="card__num">02</span>
              <h3>Learning leaves the classroom</h3>
              <p>
                Factories, museums, universities, the Yamuna riverbank and the school garden
                are all classrooms.
              </p>
            </article>
            <article className="card" data-reveal data-reveal-delay="0.16">
              <span className="card__num">03</span>
              <h3>The community is a partner</h3>
              <p>
                Parents, local institutions and volunteers shape and sustain the work — and
                build parts of it with their own hands.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell grid-2" style={{ alignItems: 'center' }}>
          <Figure
            src={img('school-together')}
            alt="Students and teachers of Umang assembled together in front of the school"
            caption="The whole school, Ganaur"
          />
          <div data-reveal>
            <p className="eyebrow">The economics of it</p>
            <h2 style={{ fontSize: 'var(--step-3)' }}>
              Paying capacity is never a criterion for admission.
            </h2>
            <div className="prose" style={{ marginTop: '1.2rem' }}>
              <p>
                Parents do not pay a fee towards their child’s education; they contribute to
                annual running costs according to their capacity. Scholarships are unlimited
                and uncapped each year, which creates a shortfall between income and
                expenditure.
              </p>
              <p>
                The school keeps itself fiscally disciplined: teachers’ salaries are modest
                and not market-driven, and the cost of building on campus is never transferred
                to parents. The shortfall is met through fundraising — which makes our
                community of supporters part of the school’s structure, not its margin.
              </p>
              <Link className="text-link" to="/support">
                See how you can support
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section tone-forest">
        <div className="shell">
          <div className="grid-2">
            <div data-reveal>
              <p className="eyebrow">Where we work</p>
              <h2>Ganaur, Rakshera and the villages between.</h2>
              <p className="lede" style={{ marginTop: '1.2rem' }}>
                Across Ganaur block in Sonipat and Samalkha block in Panipat, Disha’s
                programmes meet children at each stage of life — early childhood, school,
                migrant children, government-school children and young people.
              </p>
              <p className="lede" style={{ marginTop: '1rem' }}>
                The work is rooted in relationships with families, educators, Gram Panchayats
                and community institutions.
              </p>
            </div>
            <Figure
              src={img('campus-mural')}
              alt="A painted peacock mural on the wall of a school building"
              caption="A wall, a peacock, and a lot of children’s paint"
              ratio="square"
            />
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Learn alongside us"
        title={<>A trust is only as strong as the people who join it.</>}
        text="Whether you are a teacher, an architect, a fundraiser or a neighbour in Ganaur, there is a place for you here."
        primary={{ to: '/connect/volunteer', label: 'Volunteer with us' }}
        secondary={{ to: '/disha-trust/board-of-trustees', label: 'Meet the trustees' }}
      />
    </div>
  )
}

export function VisionMission() {
  return (
    <div className="page">
      <PageHead
        eyebrow="Vision & Mission"
        title={
          <>
            A choice and a voice for
            <br />
            every child.
          </>
        }
        lede="The sentences Disha Trust uses to decide what to do, and what to refuse."
        crumbs={[CRUMB, { label: 'Vision & Mission' }]}
      />

      <section className="section shell">
        <div className="grid-2">
          <div data-reveal>
            <p className="eyebrow">Vision</p>
            <p className="big-statement">
              Every child in India will have a <em>choice</em> and a <em>voice</em> for a just
              and equitable world.
            </p>
          </div>
          <div data-reveal data-reveal-delay="0.1">
            <p className="eyebrow">Mission</p>
            <p className="big-statement">
              Building students’ agency through democratic education for a just and equitable
              world.
            </p>
          </div>
        </div>

        <hr className="rule" style={{ marginBlock: 'clamp(2.5rem, 5vw, 4rem)' }} />

        <div className="grid-2">
          <div data-reveal>
            <p className="eyebrow">What we practise</p>
            <h2 style={{ fontSize: 'var(--step-3)' }}>Equity, justice, dignity, freedom, love.</h2>
            <p className="lede" style={{ marginTop: '1.2rem' }}>
              Five words that are easy to print on a wall and hard to run a school by. Each
              one has a practical meaning here.
            </p>
            <div style={{ marginTop: 'clamp(1.5rem, 3vw, 2rem)' }}>
              <Figure
                src={img('values-circle')}
                alt="Children and teachers sitting in a wide circle on a school lawn"
                caption="Learning in a circle — no front of the class"
                ratio="wide"
              />
            </div>
          </div>
          <div className="feature-list" data-reveal data-reveal-delay="0.1">
            {VALUES.map((value) => (
              <article className="feature-row value-row" key={value.title}>
                <span className="value-row__icon" aria-hidden="true">
                  {VALUE_ICONS[value.icon]}
                </span>
                <div>
                  <h3>{value.title}</h3>
                  <p style={{ marginTop: '0.4rem' }}>{value.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section tone-forest">
        <div className="shell">
          <Quote
            text="Education could not be business; it is not a subject of profit-making."
            by="Umang Pathshala, on its founding principle"
            big
          />
          <p className="lede" style={{ marginTop: '2rem' }}>
            Which is why half of Umang’s seats are reserved for the most deprived sections of
            society, and the other half are carried by parents themselves.
          </p>
        </div>
      </section>

      <CTABand
        eyebrow="Our work in practice"
        title={<>See how the vision looks in a classroom.</>}
        text="Philosophy, curriculum and the daily life of a democratic school."
        primary={{ to: '/umang/philosophy', label: 'Our philosophy' }}
        secondary={{ to: '/umang/our-work', label: 'Our work' }}
      />
    </div>
  )
}

export function TheoryOfChange() {
  return (
    <div className="page">
      <PageHead
        eyebrow="Theory of Change"
        title={<>From a school to a generation of change agents.</>}
        lede="With deep interventions in education, culture and literature, Disha is building a generation of empowered young people committed to an equity-based society."
        crumbs={[CRUMB, { label: 'Theory of Change' }]}
      />

      <section className="section shell">
        <div className="timeline">
          {THEORY_OF_CHANGE.map((step) => (
            <article className="timeline-item" key={step.step} data-reveal>
              <span className="timeline-item__year">{step.step}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>

        <div className="grid-2" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
          <Quote
            text="We use theatre, sport and literature to build leadership, and a consciousness of rights and duties, among young adults and adolescents."
            by="Disha Trust"
          />
          <div className="prose" data-reveal>
            <p>
              Young adults become capable of demanding accountability from the pillars of our
              democracy — bureaucracy, judiciary, media and political leaders.
            </p>
            <p>
              They participate in community institutions such as the Gram Panchayat, raising
              questions and aligning socio-politics in their region with constitutional
              values.
            </p>
            <p>
              The result we are working towards is a generation of youth that understands the
              real issues of rural communities and brings about change grounded in
              constitutional values.
            </p>
          </div>
        </div>
      </section>

      <section className="section tone-paper-deep">
        <div className="shell">
          <SectionHead
            eyebrow="Where it is happening"
            title="Four places the theory is tested."
            text="A theory of change is only as good as the rooms it survives in."
          />
          <div className="cards" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            <article className="card" data-reveal>
              <span className="card__num">School</span>
              <h3>Umang Democratic School</h3>
              <p>
                Children elect a council, run assemblies and decide how their learning is
                evaluated. Ten-plus years of practice, now shared with other schools.
              </p>
              <Link className="text-link" to="/umang/schools/democratic">
                The democratic school
              </Link>
            </article>
            <article className="card" data-reveal data-reveal-delay="0.08">
              <span className="card__num">Community</span>
              <h3>Bal Panchayat, Rakshera</h3>
              <p>
                A children’s council for the village, alongside a library, sport and learning
                support — around 100 children from government schools.
              </p>
              <Link className="text-link" to="/umang/schooling-highlights">
                Bal Panchayat
              </Link>
            </article>
            <article className="card" data-reveal data-reveal-delay="0.16">
              <span className="card__num">Network</span>
              <h3>The Agency Collective</h3>
              <p>
                Disha co-hosted India’s first National Student Agency Dialogue in Lucknow,
                and works with Akanksha Foundation across nine of its schools.
              </p>
              <Link className="text-link" to="/umang/schooling-highlights">
                Partnerships
              </Link>
            </article>
            <article className="card" data-reveal data-reveal-delay="0.24">
              <span className="card__num">Next</span>
              <h3>The Rakshera school</h3>
              <p>
                A community-led democratic school planned as a hub for the whole rural
                ecosystem: pre-school to Grade 12, plus a learning centre for the village.
              </p>
              <Link className="text-link" to="/generation-of-change-makers">
                Generation of Change Makers
              </Link>
            </article>
          </div>
        </div>
      </section>
    </div>
  )
}

export function BoardOfTrustees() {
  return (
    <div className="page">
      <PageHead
        eyebrow="Board of Trustees"
        title={<>The people accountable for Umang.</>}
        lede="Roles and responsibilities of the board that governs Disha Trust — teachers, doctors and business people from Ganaur and Delhi who have carried the school since 2012."
        crumbs={[CRUMB, { label: 'Board of Trustees' }]}
      />

      <section className="section shell">
        <div className="alumni-grid">
          {TRUSTEES.map((t, i) => (
            <article className="alumni-card" key={t.name} data-reveal data-reveal-delay={String((i % 2) * 0.06)}>
              <span className="alumni-card__years">{t.role}</span>
              <h3>{t.name}</h3>
              <p>{t.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section tone-paper-deep section--tight">
        <div className="shell grid-2">
          <div data-reveal>
            <p className="eyebrow">Governance</p>
            <h2 style={{ fontSize: 'var(--step-3)' }}>How decisions are made.</h2>
          </div>
          <div className="prose" data-reveal data-reveal-delay="0.1">
            <p>
              Disha manages Umang, but does not hold all or even a majority of decision-making
              power. Decisions that directly affect students or staff are discussed in the
              School Management Committee, which includes democratically elected
              representatives of parents, the student council, school staff and the managing
              trust members.
            </p>
            <p>
              The board meets to review finances, programmes and appointments. Trustees are
              also the school’s most frequent visitors.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export function AdvisoryBoard() {
  return (
    <div className="page">
      <PageHead
        eyebrow="Advisory Board"
        title={<>People we call when we are unsure.</>}
        lede="Evaluators, educators and school operators who advise Disha Trust on programme design, measurement and scale."
        crumbs={[CRUMB, { label: 'Advisory Board' }]}
      />

      <section className="section shell">
        <div className="grid-2">
          {ADVISORS.map((a, i) => (
            <article className="alumni-card" key={a.name} data-reveal data-reveal-delay={String((i % 2) * 0.06)}>
              <span className="alumni-card__years">{a.role}</span>
              <h3>{a.name}</h3>
              <p>{a.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section tone-forest">
        <div className="shell">
          <Quote
            text="Learning alongside: Akanksha Foundation, The Circle, The Agency Collective, Learning Initiatives for India, Ashoka University, Jindal Institute of Behavioural Sciences, Varitra Foundation, Claylab, Self Reliant India and Haryana Shiksha Manch."
            by="Partners and learning networks"
          />
        </div>
      </section>
    </div>
  )
}

export function CommunityInterventions() {
  return (
    <div className="page">
      <PageHead
        eyebrow="Community-Level Interventions"
        title={<>Beyond the school gate.</>}
        lede="Work with the wider community of Ganaur and Rakshera: skills, culture, theatre, health and a plan for learning centres that belong to villages."
        crumbs={[CRUMB, { label: 'Community-Level Interventions' }]}
      />

      <section className="section shell">
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="feature-list" data-reveal>
            {INTERVENTIONS.map((item) => (
              <article className="feature-row" key={item.title} style={{ gridTemplateColumns: '1fr' }}>
                <div>
                  <h3>{item.title}</h3>
                  <p style={{ marginTop: '0.45rem' }}>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="stack">
            <Figure
              src={img('community-gathering')}
              alt="A community gathering of adults and children at Umang"
              caption="Community programmes in Ganaur"
              ratio="square"
            />
            <Figure
              src={img('stage-udaan')}
              alt="Children performing on a stage at an evening cultural programme"
              caption="Theatre and culture as a way in"
            />
          </div>
        </div>
      </section>

      <section className="section tone-paper-deep">
        <div className="shell">
          <SectionHead
            eyebrow="What we seek to do"
            title="Disha Learning Centres."
            text="Our previous work with the community beyond Umang left us wanting to keep education at the centre of whatever we do."
          />
          <div className="grid-2" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            <div className="prose" data-reveal>
              <p>
                Vocational training alone may help people become competent and get employed,
                but our goal is to create agents of change who can push possibilities for
                themselves, their family and society. We want to take our best practices from
                the alternative model at Umang Democratic School to the larger community of
                children (3–5), young adults (11–17) and youth (18–24) in Haryana’s villages.
              </p>
              <p>
                Learning Centres will serve as hubs for progressive and democratic social
                transformation, preparing a community of young people capable of carrying the
                movement on in a self-sustaining manner.
              </p>
            </div>
            <div className="stack" data-reveal data-reveal-delay="0.1">
              <div className="notice">
                <strong>Pre-primary and primary study circle</strong>
                A strong academic and values foundation for children aged 3–5 who arrive in
                formal schooling without a kindergarten base.
              </div>
              <div className="notice">
                <strong>Elementary study circle</strong>
                Bridge courses for children with learning gaps from drop-out or the pandemic,
                and remedial classes for those who feel behind.
              </div>
              <div className="notice">
                <strong>Library, sport and Theatre of the Oppressed</strong>
                A space to read for pleasure, play, and engage directly with difficult social
                questions.
              </div>
              <div className="notice">
                <strong>Capacity building workshops</strong>
                Life skills, leadership, and awareness of local social issues — for young
                people’s own growth and careers.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <Stats
            items={[
              { value: '280', label: 'People screened at our free eye camp' },
              { value: '66', label: 'Units of blood donated' },
              { value: '~100', label: 'Government-school children in free programmes' },
              { value: '50–60', label: 'Children at Kabaddi practice every day' },
            ]}
          />
        </div>
      </section>
    </div>
  )
}
