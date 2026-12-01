import { Link } from 'react-router-dom'
import { img } from '../../content/site'
import { SCHOOLS } from '../../content/umang'
import { CTABand, Figure, PageHead, Quote, SectionHead, Stats } from '../../components/ui'

const CRUMB = { label: 'Umang', to: '/umang/history' }

export function SchoolsIndex() {
  return (
    <div className="page">
      <PageHead
        eyebrow="Our Schools"
        title={<>Three schools, deliberately small.</>}
        lede="A donation-funded democratic school, a self-sustainable model school, and a network of pathshalas beside brick kilns."
        crumbs={[CRUMB, { label: 'Our Schools' }]}
      />

      <section className="section shell">
        <div className="grid-3">
          {SCHOOLS.map((school, i) => (
            <Link
              className="media-card"
              to={school.slug}
              key={school.slug}
              data-reveal
              data-reveal-delay={String(i * 0.07)}
            >
              <img src={img(school.image)} alt={school.name} loading="lazy" />
              <span className="media-card__meta">
                {school.students} · {school.teachers}
              </span>
              <h3>{school.name}</h3>
              <p>{school.summary}</p>
              <span className="text-link">Read more</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section tone-paper-deep">
        <div className="shell">
          <SectionHead
            eyebrow="Economics"
            title="Why three models, not one."
            text="Umang should be accessible to every parent seriously exploring alternative education, and paying capacity should never be an admission criterion. Three models let us test how that survives contact with real budgets."
          />
          <div className="grid-3" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            {SCHOOLS.map((school) => (
              <article className="card" key={school.slug} data-reveal>
                <span className="card__num">{school.name}</span>
                <p>{school.economics}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export function DemocraticSchool() {
  return (
    <div className="page">
      <PageHead
        eyebrow="Umang Democratic School · Ganaur"
        title={<>Where children practise democracy every day.</>}
        lede="The original school: about 100 students, 10 full-time and 4 part-time teachers, and a council elected by children."
        crumbs={[CRUMB, { label: 'Our Schools', to: '/umang/schools' }, { label: 'Democratic School' }]}
      />

      <section className="section shell">
        <div className="grid-2" style={{ alignItems: 'center' }}>
          <Figure
            src={img('school-together')}
            alt="The whole school gathered in front of the building"
            caption="Umang Democratic School, Ganaur"
          />
          <div data-reveal>
            <p className="eyebrow">The school</p>
            <h2 style={{ fontSize: 'var(--step-3)' }}>A school that belongs to the people in it.</h2>
            <div className="prose" style={{ marginTop: '1.2rem' }}>
              <p>
                Founded in 2012, Umang Democratic School is where the method was built: study
                groups by pace, no bells, no ranking, one vote each in the school council, and
                a School Management Committee with elected parent, student and staff
                representatives.
              </p>
              <p>
                About 20% of running costs come from parents’ contributions, according to
                capacity; the rest is met through donations from well-wishers.
              </p>
            </div>
            <div className="spec-list" style={{ marginTop: '1.5rem' }}>
              <div>
                <dt>Students</dt>
                <dd>~100</dd>
              </div>
              <div>
                <dt>Teachers</dt>
                <dd>10 full-time, 4 part-time</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>Lalheri Road, Ganaur</dd>
              </div>
              <div>
                <dt>Founded</dt>
                <dd>2012</dd>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section tone-forest">
        <div className="shell">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div data-reveal>
              <p className="eyebrow">A day here</p>
              <h2>Morning assembly, then whatever the day needs.</h2>
              <div className="prose" style={{ marginTop: '1.2rem' }}>
                <p>
                  Saturday assemblies begin with songs free of religious affiliation, followed
                  by a meeting where any student or teacher can raise a concern in front of the
                  whole school.
                </p>
                <p>
                  Classes are small study groups. Children keep the school themselves —
                  classrooms, bathrooms, dishes — because ownership is learned by doing the
                  unglamorous work.
                </p>
                <p>
                  Afternoons run to sport, theatre, art, the library or a project someone
                  started and has not finished.
                </p>
              </div>
              <Quote text="Fear of punishment, judgement and isolation has an adverse impact on a child’s mind." by="Umang, on why there is no punishment" />
            </div>
            <div className="collage collage--offset">
              <Figure
                src={img('classroom-circle')}
                alt="Children and teachers in a circle on the floor"
                caption="Circle time"
                ratio="square"
              />
              <Figure
                src={img('walkway')}
                alt="A covered walkway at the school with children in the distance"
                caption="Between classes"
                ratio="square"
              />
            </div>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Visit the school"
        title={<>About 70 km from Delhi, just off the Delhi–Panipat highway.</>}
        text="Come for a morning assembly, stay for lunch, and see how a school runs when children hold the vote."
        primary={{ to: '/connect/getting-to-umang', label: 'How to get here' }}
        secondary={{ to: '/umang/schooling-highlights', label: 'Schooling highlights' }}
      />
    </div>
  )
}

export function FoundationSchool() {
  return (
    <div className="page">
      <PageHead
        eyebrow="Umang Foundation School"
        title={<>Small by design, sustainable on purpose.</>}
        lede="Twenty-two students, two full-time teachers and one part-time teacher — a model built to prove a small school can pay for itself without charging parents a fee."
        crumbs={[CRUMB, { label: 'Our Schools', to: '/umang/schools' }, { label: 'Foundation School' }]}
      />

      <section className="section shell">
        <div className="grid-2" style={{ alignItems: 'center' }}>
          <div data-reveal>
            <p className="eyebrow">The model</p>
            <h2 style={{ fontSize: 'var(--step-3)' }}>A school that can stand on its own.</h2>
            <div className="prose" style={{ marginTop: '1.2rem' }}>
              <p>
                Foundation School is Umang’s self-sustainable model: the same democratic
                practice, the same study groups, the same absence of ranking — run on its own
                income.
              </p>
              <p>
                It is deliberately small. High teacher-to-student ratios and modest running
                costs are treated as educational design choices rather than efficiencies to be
                optimised away.
              </p>
              <p>
                For Umang, the point of the model is to answer a question that donors and
                parents both ask: can good schooling exist without permanent subsidy?
              </p>
            </div>
            <div className="spec-list" style={{ marginTop: '1.5rem' }}>
              <div>
                <dt>Students</dt>
                <dd>22</dd>
              </div>
              <div>
                <dt>Teachers</dt>
                <dd>2 full-time, 1 part-time</dd>
              </div>
              <div>
                <dt>Model</dt>
                <dd>Self-sustainable</dd>
              </div>
            </div>
          </div>
          <Figure
            src={img('class-group')}
            alt="A group of children and a teacher in a classroom"
            caption="Small groups, close teaching"
            ratio="tall"
          />
        </div>
      </section>

      <section className="section tone-paper-deep">
        <div className="shell">
          <Stats
            items={[
              { value: '22', label: 'Students on roll' },
              { value: '3', label: 'Teachers' },
              { value: '1', label: 'Model school, replicated nowhere else' },
              { value: '0', label: 'Fees charged to parents' },
            ]}
          />
          <p className="lede" style={{ marginTop: '1.5rem' }}>
            Parents contribute what they can toward annual running costs. The school meets the
            rest itself.
          </p>
        </div>
      </section>
    </div>
  )
}

export function Pathshala() {
  return (
    <div className="page">
      <PageHead
        eyebrow="Umang Pathshala"
        title={<>The school that goes to the brick kilns.</>}
        lede="Umang Pathshala began as five learning centres beside brick kilns around Sonipat. It is now a network of ten Maati Pathshalas reaching around 350 children of migrant families."
        crumbs={[CRUMB, { label: 'Our Schools', to: '/umang/schools' }, { label: 'Pathshala' }]}
      />

      <section className="section shell">
        <div className="grid-2" style={{ alignItems: 'center' }}>
          <Figure
            src={img('children-tree')}
            alt="Children gathered under a tree at a pathshala"
            caption="A pathshala, most of them still open-air"
          />
          <div data-reveal>
            <p className="eyebrow">Why it exists</p>
            <h2 style={{ fontSize: 'var(--step-3)' }}>
              In Sonipat, Disha has been trying to get children of brick kiln workers into
              schools.
            </h2>
            <div className="prose" style={{ marginTop: '1.2rem' }}>
              <p>
                The environment has not been encouraging for students to continue schooling.
                Their lives are hard to imagine — dust, barren land, no shelter, no toilets, no
                sanitation, no clean water.
              </p>
              <p>
                Through Umang Pathshala we provide a safe space and friendly environment inside
                the brick factory: skill-based lessons and games alongside academics, with
                additional emphasis on nutrition and hygiene.
              </p>
              <p>
                Before the project begins, parents are counselled so that they acknowledge the
                importance of education. Books, stationery and uniforms are free for every
                child.
              </p>
            </div>
            <div className="hero__actions">
              <Link className="btn btn--clay" to="/umang/out-of-school-classes">
                Read the out-of-school story
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section tone-forest">
        <div className="shell">
          <div className="grid-2">
            <div data-reveal>
              <p className="eyebrow">How children are grouped</p>
              <h2>Three age groups, one promise.</h2>
              <div className="spec-list" style={{ marginTop: '1.5rem' }}>
                <div>
                  <dt>Sub-junior</dt>
                  <dd>4–6 years</dd>
                </div>
                <div>
                  <dt>Junior</dt>
                  <dd>7–10 years</dd>
                </div>
                <div>
                  <dt>Senior</dt>
                  <dd>11–14 years</dd>
                </div>
              </div>
            </div>
            <div className="prose" data-reveal data-reveal-delay="0.1">
              <p>
                The courses are designed for the three groups, with innovative techniques,
                games and skill-based lessons alongside academics. The aim is basic education,
                capacity building and the confidence to enter age-appropriate classes in nearby
                village schools later.
              </p>
              <p>
                Five pathshalas were planned in close proximity to kilns when the project
                started. Today the network, run with Learning Initiatives for India, covers 10
                pathshalas and 17 kilns — and in March 2026 the first built classroom opened at
                Hanuman Bhatta, Panchi.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <Stats
            items={[
              { value: '~350', label: 'Children in the pathshala network' },
              { value: '10', label: 'Pathshalas' },
              { value: '17', label: 'Brick kilns reached' },
              { value: '3–6', label: 'Focus age group for foundational learning' },
            ]}
          />
        </div>
      </section>
    </div>
  )
}
