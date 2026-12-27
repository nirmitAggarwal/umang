import { useState } from 'react'
import { Link } from 'react-router-dom'
import { img } from '../../content/site'
import {
  EVENTS,
  HIGHLIGHTS,
  LEVELS,
  PHILOSOPHY,
  SCHOOLS,
  TEACHERS,
  TESTIMONIALS,
} from '../../content/umang'
import { RoadJourney } from '../../components/RoadJourney'
import {
  Accordion,
  CTABand,
  Figure,
  PageHead,
  Quote,
  SectionHead,
  Stats,
} from '../../components/ui'

const CRUMB = { label: 'Umang', to: '/umang/history' }

/* ---------------------------------------------------------------- history */

export function History() {
  return (
    <div className="page">
      <section className="journey-hero">
        <div className="shell">
          <div className="journey-hero__inner">
            <p className="eyebrow" data-reveal>
              Our journey at a glance
            </p>
            <h1 className="journey-hero__title" data-reveal data-reveal-delay="0.05">
              From one classroom to a <em>community of learning</em>
            </h1>
            <p className="journey-hero__lede" data-reveal data-reveal-delay="0.15">
              Fourteen years of experiments, mistakes and children who kept coming back.
              This is how a question asked in an orphanage in Ganaur became a network of
              schools, pathshalas and village learning centres.
            </p>
            <div className="journey-hero__actions" data-reveal data-reveal-delay="0.2">
              <a
                className="btn btn--clay"
                href="#journey"
                onClick={(event) => {
                  event.preventDefault()
                  document
                    .getElementById('journey')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
              >
                Travel the timeline
              </a>
              <Link className="btn btn--ghost" to="/umang/our-work">
                Our work today
              </Link>
            </div>
          </div>

          <div className="journey-collage">
            <figure className="journey-tile journey-tile--image" data-reveal>
              <img
                src={img('children-mud')}
                alt="Two young children sitting together on the ground outside"
                loading="lazy"
              />
              <figcaption>Ganaur · the early years</figcaption>
            </figure>

            <div className="journey-tile journey-tile--forest" data-reveal data-reveal-delay="0.06">
              <span className="journey-tile__kicker">2012</span>
              <span className="journey-tile__big">32</span>
              <p>children and two teachers in an orphanage — the first classroom.</p>
            </div>

            <div className="journey-tile journey-tile--clay" data-reveal data-reveal-delay="0.12">
              <span className="journey-tile__kicker">A belief</span>
              <span className="journey-tile__big">
                One child,
                <br />
                one <em>voice</em>.
              </span>
              <p>Democracy practised daily, not taught as a lesson.</p>
            </div>

            <figure
              className="journey-tile journey-tile--image"
              data-reveal
              data-reveal-delay="0.18"
            >
              <img
                src={img('classroom-circle')}
                alt="A circle of children and teachers sitting together on colourful mats"
                loading="lazy"
              />
              <figcaption>Learning in a circle · no front of the class</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="lead-block">
          <div className="lead-block__label" data-reveal>
            <p className="eyebrow">Where it began</p>
          </div>
          <div>
            <p className="big-statement" data-reveal>
              A simple question about who school is for.
            </p>
            <div className="grid-2" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
              <div className="prose" data-reveal>
                <p>
                  Disha Trust was registered in 2012 in Ganaur, Haryana. It began with 32
                  children and two teachers at an orphanage, and with a question that still
                  guides it: how can education become meaningful, accessible and dignified
                  for children whose circumstances keep them at the margins?
                </p>
                <p>
                  That early work with children from underserved communities slowly grew
                  into Umang, a school willing to experiment with child-centred,
                  participatory ways of learning.
                </p>
                <p>
                  What began as one borrowed room is now a connected ecosystem — a
                  democratic school, ten Maati Pathshalas at brick kilns, early learning
                  centres in villages, and a school taking root in Rakshera.
                </p>
              </div>
              <Figure
                src={img('chalkboard')}
                alt="A child writing on a chalkboard in a classroom"
                caption="The classroom is a place to ask, not to recite"
                ratio="portrait"
              />
            </div>
          </div>
        </div>
      </section>

      <RoadJourney showHeading={false} />

      <section className="section tone-forest">
        <div className="shell grid-2" style={{ alignItems: 'center' }}>
          <div data-reveal>
            <p className="eyebrow">Today</p>
            <h2 style={{ fontSize: 'var(--step-3)' }}>
              One journey, many stages of a child’s life.
            </h2>
            <div className="prose" style={{ marginTop: '1.2rem' }}>
              <p>
                Across Ganaur block in Sonipat and Samalkha block in Panipat, Disha’s
                programmes meet children at each stage: early childhood centres in Ganaur,
                Bega and Rakshera; the Umang Democratic School; Maati Pathshalas for
                migrant children; Bal Panchayat, a library and sport for government-school
                children; and the Umang Rural Fellowship for young women.
              </p>
            </div>
            <div className="hero__actions">
              <Link className="btn btn--clay" to="/umang/our-work">
                Our work today
              </Link>
              <Link className="btn btn--ghost" to="/generation-of-change-makers">
                The Rakshera school
              </Link>
            </div>
          </div>
          <Figure
            src={img('assembly-flag')}
            alt="Children assembled for a flag hoisting at the school"
            caption="Assembly, Ganaur"
            ratio="square"
          />
        </div>
      </section>

      <CTABand
        eyebrow="Be part of the next mile"
        title={<>The road from 2012 was built by people who showed up.</>}
        text="Teach for a term, fund a classroom, or visit us in Ganaur. The next chapter of this journey is still being written."
        primary={{ to: '/support', label: 'Support Umang' }}
        secondary={{ to: '/connect/volunteer', label: 'Volunteer with us' }}
      />
    </div>
  )
}

/* ---------------------------------------------------------------- our work */

export function OurWork() {
  const areas = [
    {
      title: 'Umang Democratic School',
      text: 'The original school in Ganaur: about 100 students, 10 full-time and 4 part-time teachers, run with student elections, committees and a School Management Committee.',
      to: '/umang/schools/democratic',
    },
    {
      title: 'Maati Pathshalas',
      text: 'Learning beside brick kilns, built with parents, on a calendar that follows migration. Ten pathshalas, 17 kilns, around 350 children — most of them open-air.',
      to: '/umang/out-of-school-classes',
    },
    {
      title: 'Early learning in villages',
      text: 'Centres in Bega and Rakshera, and Toybox at Ashoka University, where women trained by Umang teach children aged three to six through projects, nature and play.',
      to: '/umang/out-of-school-classes',
    },
    {
      title: 'Youth and community, Rakshera',
      text: 'Bal Panchayat, a community library, learning support with computers and tablets, and daily Kabaddi coaching for about 100 children from government schools.',
      to: '/umang/schooling-highlights',
    },
    {
      title: 'Umang Rural Fellowship',
      text: 'Young women facing barriers to studying after school receive educational support, mentoring, teacher training and a stipend while working as teaching assistants.',
      to: '/umang/alumni',
    },
    {
      title: 'Teacher training and partnerships',
      text: 'Five women teachers spent fifteen days at Circle U in Pune. Practice is shared with Akanksha Foundation schools and through The Agency Collective.',
      to: '/umang/schooling-highlights',
    },
  ]

  return (
    <div className="page">
      <PageHead
        eyebrow="Our Work"
        title={<>One programme, six ways in.</>}
        lede="Umang is not a project with beneficiaries. It is a connected set of places where children can keep learning — at school, at the kiln, in the village, and after school ends."
        crumbs={[CRUMB, { label: 'Our Work' }]}
      />

      <section className="section shell">
        <div className="grid-3">
          {areas.map((area, i) => (
            <article className="card" key={area.title} data-reveal data-reveal-delay={String((i % 3) * 0.07)}>
              <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
              <Link className="text-link" to={area.to}>
                Read more
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section tone-forest">
        <div className="shell">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div data-reveal>
              <p className="eyebrow">Three schools</p>
              <h2>Different economics. Same democracy.</h2>
              <p className="lede" style={{ marginTop: '1.2rem' }}>
                Umang runs three small schools on three different economic models — a donation-funded
                school, a self-sustainable school and a school at the brick kilns where nothing
                is charged at all.
              </p>
            </div>
            <div className="feature-list">
              {SCHOOLS.map((school) => (
                <article className="feature-row" key={school.slug} style={{ gridTemplateColumns: '1fr' }}>
                  <div>
                    <h3 style={{ fontSize: 'var(--step-1)' }}>{school.name}</h3>
                    <p style={{ marginTop: '0.35rem' }}>{school.economics}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="People"
            title="Good education begins with good teachers."
            text="Small groups, equal voices, and teachers who are learners themselves."
          />
          <div style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            {TEACHERS.map((teacher) => (
              <article className="teacher" key={teacher.name} data-reveal>
                <img src={img(teacher.image)} alt={teacher.name} loading="lazy" />
                <div>
                  <h3>{teacher.name}</h3>
                  <p className="teacher__role">{teacher.role}</p>
                </div>
                <p>{teacher.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Teach with us"
        title={<>We are always looking for teachers who want to learn something new.</>}
        text="If you believe education should begin with questions rather than answers, write to us."
        primary={{ to: '/connect/join-us', label: 'Join the team' }}
        secondary={{ to: '/support', label: 'Support a teacher' }}
      />
    </div>
  )
}

/* ---------------------------------------------------------------- philosophy */

export function PhilosophyPage() {
  return (
    <div className="page">
      <PageHead
        eyebrow="Philosophy & Educational Approach"
        title={<>Learning cannot happen in fear.</>}
        lede="Umang’s mission is a student-centred learning environment that brings out the full potential of children to think critically and relate to their social realities — through a democratic value system and creative pedagogy."
        crumbs={[CRUMB, { label: 'Philosophy' }]}
      />

      <section className="section shell">
        <div className="grid-2">
          {PHILOSOPHY.map((value, i) => (
            <article className="card" key={value.title} data-reveal data-reveal-delay={String((i % 2) * 0.06)}>
              <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section tone-paper-deep">
        <div className="shell">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div data-reveal>
              <p className="eyebrow">Curriculum & pedagogy</p>
              <h2>From kindergarten to Class 10, and then to any board.</h2>
              <p className="lede" style={{ marginTop: '1.2rem' }}>
                Children move through four levels at their own pace. Age is a rough guide;
                readiness decides.
              </p>
              <div style={{ marginTop: '1.5rem' }}>
                <Figure
                  src={img('class-reading')}
                  alt="Children reading and working together at a table"
                  caption="Study groups are formed by pace, not by age"
                />
              </div>
            </div>
            <div data-reveal data-reveal-delay="0.1">
              <Accordion
                items={LEVELS.map((level) => ({
                  title: `${level.title} · ${level.ages}`,
                  body: <p>{level.text}</p>,
                }))}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Life at Umang"
            title="Where learning is fun."
            text="Morning assemblies on Saturdays with songs free of religious affiliation, followed by a meeting where any student or teacher can raise a concern in front of the whole school."
          />
          <div className="grid-2" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            <div className="prose" data-reveal>
              <h3 style={{ marginTop: 0 }}>Learning at your own pace</h3>
              <p>
                Umang has opted out of school bells and fixed routines, because the constraint
                on learning usually comes from time limits. Students can stay back to practise
                sport, work on personal or academic projects, receive guidance — or simply
                play.
              </p>
              <h3>Consensus and conflict resolution</h3>
              <p>
                Every decision is taken by majority voting, where each student and teacher has
                one vote. Committee members represent all age groups. Proposals from
                committees are voted on in council meetings.
              </p>
              <h3>Learning through new perspectives</h3>
              <p>
                Guests from different disciplines are invited to lecture on themes the school
                is working through. Saturdays are designed for hobbies and co-curricular
                interests: sport, dance, theatre.
              </p>
            </div>
            <div className="stack">
              <Figure
                src={img('circle-outdoors')}
                alt="Children and teachers making something together on the ground outdoors"
                caption="Saturday, and the ground is the classroom"
                ratio="square"
              />
              <Figure
                src={img('chalkboard')}
                alt="Two girls pointing at sums written on a small chalkboard"
                caption="Explaining your work to a friend is part of the work"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section tone-forest">
        <div className="shell">
          <Quote
            text="Students are not divided into grade levels based on age or aptitude. They are divided into study groups based on their pace of learning."
            by="Umang’s philosophy"
            big
          />
        </div>
      </section>
    </div>
  )
}

/* ---------------------------------------------------------------- future */

export function FuturePlans() {
  const plans = [
    ['Build the Umang School at Rakshera', 'Starting with an early years centre of six classrooms.'],
    ['Open more Maati Pathshalas', 'Near brick kiln communities, and build classrooms for those still open to the sky.'],
    ['Start a library and after-school programme', 'For village children, alongside learning support and sport.'],
    ['Support more children into government schools', 'Helping families through admissions and paperwork.'],
    ['Develop an early childhood curriculum model', 'Built from the practice of our centres in Bega, Rakshera and at the kilns.'],
    ['Strengthen teacher training', 'For our teachers and volunteers, most of them women from the communities we serve.'],
  ]

  return (
    <div className="page">
      <PageHead
        eyebrow="Future Plans"
        title={<>What the next few years hold.</>}
        lede="Disha Trust’s 2026–27 commitments, and the school rising in Rakshera that will anchor them."
        crumbs={[CRUMB, { label: 'Future Plans' }]}
      />

      <section className="section shell">
        <div className="timeline">
          {plans.map(([title, text], i) => (
            <article className="timeline-item" key={title} data-reveal>
              <span className="timeline-item__year">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section tone-forest">
        <div className="shell gocm-band" style={{ background: 'transparent' }}>
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div data-reveal>
              <p className="eyebrow">The major milestone</p>
              <h2 style={{ fontSize: 'var(--step-4)' }}>Generation of Change Makers</h2>
              <p className="lede" style={{ marginTop: '1.2rem' }}>
                A community-led democratic school in Rakshera, Panipat district — Nursery to
                Grade 2 from April 2027, growing to Grade 12, with a Community Learning and
                Resource Centre for the whole village.
              </p>
              <div className="hero__actions">
                <Link className="btn btn--clay" to="/generation-of-change-makers">
                  Explore the project
                </Link>
              </div>
            </div>
            <Figure
              src={img('campus-road')}
              alt="The road leading to the school campus in Rakshera"
              caption="Rakshera, Panipat district"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

/* ---------------------------------------------------------------- highlights */

export function SchoolingHighlights() {
  return (
    <div className="page">
      <PageHead
        eyebrow="Schooling Highlights"
        title={<>The practices that make Umang, Umang.</>}
        lede="Four everyday practices — not annual events — that children, teachers and parents run together."
        crumbs={[CRUMB, { label: 'Schooling Highlights' }]}
      />

      {HIGHLIGHTS.map((practice, index) => {
        const tones = ['', 'tone-forest', 'tone-paper-deep', 'tone-clay']
        const tone = tones[index % tones.length]
        return (
        <section
          key={practice.slug}
          className={`section ${tone}`}
          id={practice.slug}
        >
          <div className="shell">
            <div className="grid-2" style={{ alignItems: 'center' }}>
              <div style={{ order: index % 2 === 1 ? 2 : 1 }} data-reveal>
                <p className="eyebrow">
                  {practice.num} · Practice
                </p>
                <h2 style={{ fontSize: 'var(--step-4)' }}>{practice.title}</h2>
                <p className="lede" style={{ marginTop: '1.2rem' }}>
                  {practice.lede}
                </p>
                <div className="prose" style={{ marginTop: '1.2rem' }}>
                  {practice.paragraphs.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
                <Quote text={practice.quote.text} by={practice.quote.by} />
              </div>
              <Figure
                src={img(practice.image)}
                alt={practice.title}
                ratio={index % 2 === 1 ? 'square' : 'tall'}
                clip
              />
            </div>
          </div>
        </section>
        )
      })}

      <CTABand
        eyebrow="See it for yourself"
        title={<>The best way to understand a democratic school is to sit in one.</>}
        text="Visitors are welcome in Ganaur. Write ahead and we will make time for you."
        primary={{ to: '/connect/getting-to-umang', label: 'Plan a visit' }}
        secondary={{ to: '/umang/past-events', label: 'Past events' }}
      />
    </div>
  )
}

/* ---------------------------------------------------------------- out of school */

export function OutOfSchool() {
  return (
    <div className="page">
      <section className="hero hero--bleed">
        <img
          className="hero__bg"
          src={img('kiln-children')}
          alt="Children at a brick kiln settlement"
          data-parallax="12"
        />
        <div className="shell">
          <p className="eyebrow" data-reveal>Out-of-School Classes</p>
          <h1 className="hero__title" data-reveal data-reveal-delay="0.05">
            350 children who could not go to school. So the school went to them.
          </h1>
          <p className="hero__lede" style={{ marginTop: '1.5rem' }} data-reveal data-reveal-delay="0.15">
            Their parents migrated to work at brick kilns. Umang’s teachers went with
            them — and will keep going when the families move again.
          </p>
        </div>
      </section>

      <section className="section shell">
        <div className="lead-block">
          <div className="lead-block__label">
            <p className="eyebrow">The challenge</p>
          </div>
          <div>
            <p className="big-statement" data-reveal>
              Brick kilns are one of the most exploitative forms of child labour in India.
            </p>
            <div className="prose" style={{ marginTop: 'clamp(1.5rem, 3vw, 2.5rem)' }} data-reveal>
              <p>
                Families who work at Haryana’s brick kilns migrate for eight to nine months a
                year. Their children live far from government schools, often lack the
                documents needed to enrol, and face discrimination when they do. Their lives
                are hard to imagine: dust, barren land, no shelter, no toilets, no clean water
                — an absolute dearth of basic amenities.
              </p>
              <p>
                Most never get any early learning. For a child of four or five, that is not a
                gap in a syllabus; it is the end of schooling before it begins.
              </p>
            </div>
          </div>
        </div>

        <div className="grid-2" style={{ marginTop: 'clamp(2rem, 5vw, 4rem)' }}>
          <Figure
            src={img('learning-at-kiln')}
            alt="Children writing at a makeshift learning space near brick kilns"
            caption="A class beside the kiln"
            clip
          />
          <Figure
            src={img('chalkboard')}
            alt="Two children explaining their work on a chalkboard"
            caption="Foundational literacy and numeracy, taught through play"
            ratio="square"
            clip
          />
        </div>
      </section>

      <section className="section tone-paper-deep">
        <div className="shell">
          <SectionHead
            eyebrow="What Umang did"
            title="Maati Pathshalas — schools made of soil."
            text="Learning spaces built with parents, from mud and local materials, beside the kiln where families live and work."
          />
          <div className="grid-3" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            <article className="card" data-reveal>
              <span className="card__num">01 · Where they live</span>
              <h3>The school comes to the kiln</h3>
              <p>
                Children aged 3 to 6 learn through play and experience, with a strong focus on
                foundational literacy and numeracy.
              </p>
            </article>
            <article className="card" data-reveal data-reveal-delay="0.08">
              <span className="card__num">02 · When they move</span>
              <h3>A calendar that follows migration</h3>
              <p>
                The academic year runs October to June, matching the migration cycle rather
                than fighting it.
              </p>
            </article>
            <article className="card" data-reveal data-reveal-delay="0.16">
              <span className="card__num">03 · Who owns it</span>
              <h3>Built and kept by parents</h3>
              <p>
                Parents build the space with their own labour, keep a community fund for
                stationery and upkeep, and join in their children’s learning.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div data-reveal>
              <p className="eyebrow">Continuity</p>
              <h2 style={{ fontSize: 'var(--step-3)' }}>
                Migration should not mean the end of an education.
              </h2>
              <div className="prose" style={{ marginTop: '1.2rem' }}>
                <p>
                  Temporary classes are easy to start and easy to lose. When families move on,
                  the classroom usually stays behind — and the child starts again, or does not.
                </p>
                <p>
                  Umang’s teachers will move with the children to their home states when their
                  families migrate again, helping them settle into the local education system
                  and continue learning. The relationship, not the building, is what carries.
                </p>
                <p>
                  Five children have already moved toward government schools this year, with
                  Umang helping families through admissions and paperwork.
                </p>
              </div>
            </div>
            <div className="stack">
              <Figure
                src={img('children-tree')}
                alt="A group of children standing together under a large tree"
                caption="Under the sky, and sometimes under a tree"
                ratio="tall"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section tone-forest">
        <div className="shell">
          <Stats
            items={[
              { value: '~350', label: 'Children of migrant brick kiln workers learning' },
              { value: '10', label: 'Maati Pathshalas, most open-air' },
              { value: '17', label: 'Brick kilns reached' },
              { value: '5', label: 'Children moved toward mainstream school' },
            ]}
          />
          <div className="grid-2" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            <Quote
              text="When children can’t reach a school, we take the school to them."
              by="Disha Trust annual report, 2025–26"
              big
            />
            <div className="prose" data-reveal>
              <p>
                In March 2026 the first built classroom opened at a Maati Pathshala in Hanuman
                Bhatta, Panchi — the first of many that will replace tarpaulin and open sky.
              </p>
              <p>
                In May 2025, ten pathshalas were inaugurated with Learning Initiatives for
                India at an evening of children’s theatre. The network now works with 17 kilns
                in Ganaur and nearby.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Keep a classroom running"
        title={<>A pathshala costs less than most people imagine. Keeping a teacher there costs more.</>}
        text="Support pays for teachers’ stipends, learning kits, and the first real classrooms at the kilns."
        primary={{ to: '/support', label: 'Support a pathshala' }}
        secondary={{ to: '/umang/our-work', label: 'Our work' }}
      />
    </div>
  )
}

/* ---------------------------------------------------------------- testimonials */

export function TestimonialsPage() {
  const groups = Array.from(new Set(TESTIMONIALS.map((t) => t.group)))

  return (
    <div className="page">
      <PageHead
        eyebrow="Testimonials"
        title={<>In their own words.</>}
        lede="Quotes from students, teachers and the school’s own reports — reproduced as they were recorded, without embellishment."
        crumbs={[CRUMB, { label: 'Testimonials' }]}
      />

      <section className="section shell">
        <div className="stack" style={{ display: 'grid', gap: 'clamp(2rem, 4vw, 3.5rem)' }}>
          {groups.map((group) => (
            <div key={group}>
              <p className="eyebrow">{group}</p>
              <div className="grid-2">
                {TESTIMONIALS.filter((t) => t.group === group).map((t) => (
                  <figure className="quote" key={t.quote} data-reveal>
                    <blockquote style={{ fontSize: 'clamp(1.25rem, 2.1vw, 1.75rem)' }}>
                      “{t.quote}”
                    </blockquote>
                    <figcaption>
                      {t.by} · {t.context}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="notice" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }} data-reveal>
          <strong>We are still collecting voices</strong>
          Parents, alumni and community members — we would rather publish your words than
          write them for you. If you have studied or taught at Umang, write to us and we will
          add your testimony here.
          <div className="hero__actions" style={{ marginTop: '1rem' }}>
            <Link className="btn btn--ghost" to="/connect/contact">
              Share your story
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ---------------------------------------------------------------- alumni */

export function Alumni() {
  return (
    <div className="page">
      <PageHead
        eyebrow="Alumni"
        title={<>The first generation is now old enough to tell us what worked.</>}
        lede="Umang began in 2012. Some of the children who walked in then are adults now — and we are gathering their stories, in their own words."
        crumbs={[CRUMB, { label: 'Alumni' }]}
      />

      <section className="section shell">
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div data-reveal>
            <p className="eyebrow">Where we are</p>
            <h2 style={{ fontSize: 'var(--step-3)' }}>An honest inventory.</h2>
            <div className="prose" style={{ marginTop: '1.2rem' }}>
              <p>
                We do not have a formal alumni register, and we would rather say that than
                invent profiles. What we do have is a long relationship with families in
                Ganaur, Dakkot and the villages around Rakshera, and a growing number of former
                students who come back to visit, teach and play.
              </p>
              <p>
                Two Class 10 students presented Umang’s approach at a national seminar at Aditi
                Mahavidyalaya, University of Delhi. Others have moved into government schools,
                into Class 10 and 12 examinations, and into work. Some of the young women who
                finished school are now the teachers of the next cohort.
              </p>
              <p>
                The Umang Rural Fellowship exists for exactly this moment: young women who face
                barriers to studying after school receive educational support, mentoring,
                teacher training and a stipend while they work as teaching assistants.
              </p>
            </div>
          </div>
          <div className="stack">
            <Figure
              src={img('girl-smile')}
              alt="A girl smiling at the camera"
              caption="Umang, Ganaur"
              ratio="tall"
            />
            <Figure
              src={img('alumni-kamla-bhasin')}
              alt="An older woman with white hair standing with three young women outdoors"
              caption="Alumni with Kamla Bhasin"
              ratio="wide"
            />
            <div className="notice">
              <strong>Are you an alum?</strong>
              Tell us what you are doing now, and what you remember about school. We will
              publish it with your name, or without it if you prefer.
              <div style={{ marginTop: '0.8rem' }}>
                <Link className="text-link" to="/connect/contact">
                  Write to us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section tone-paper-deep">
        <div className="shell">
          <SectionHead
            eyebrow="Continuity"
            title="From student to teacher."
            text="Three young women began as the pilot Umang Rural Fellowship cohort, working alongside experienced teachers in Rakshera."
          />
          <div className="grid-3" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            <article className="card" data-reveal>
              <span className="card__num">The fellowship</span>
              <h3>Study alongside teaching</h3>
              <p>
                Educational support and mentoring, plus teacher training and a stipend for work
                as a teaching assistant.
              </p>
            </article>
            <article className="card" data-reveal data-reveal-delay="0.08">
              <span className="card__num">The reason</span>
              <h3>A bridge, not a stopgap</h3>
              <p>
                For young women in Rakshera, continuing to study after school was once nearly
                impossible. The fellowship keeps them learning while they earn.
              </p>
            </article>
            <article className="card" data-reveal data-reveal-delay="0.16">
              <span className="card__num">The result</span>
              <h3>Teachers from the village</h3>
              <p>
                Women trained by Umang now teach in Rakshera and Bega — schools that grow their
                own teachers keep them.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ---------------------------------------------------------------- past events */

/* Photographs from the school's own archive. Captions describe what is in the
   frame; they are deliberately not tied to individual events. */
const ARCHIVE = [
  { src: 'children-tree', alt: 'Children in pink uniforms seated outside at a pathshala', caption: 'Pathshala children, Ganaur' },
  { src: 'assembly-flag', alt: 'A school assembly gathered on a field', caption: 'Assembly on the field' },
  { src: 'class-group', alt: 'Children and a teacher working together in a classroom', caption: 'A study group at work' },
  { src: 'walkway', alt: 'A planted walkway with children in the distance', caption: 'Between classes' },
  { src: 'class-work', alt: 'Children showing work they have made', caption: 'Work worth showing' },
  { src: 'community-gathering', alt: 'Families and children gathered together outdoors', caption: 'The school and its families' },
  { src: 'chalkboard', alt: 'Two children explaining sums on a small chalkboard', caption: 'Explaining it to a friend' },
  { src: 'children-smile', alt: 'Children smiling together outdoors', caption: 'Break time' },
]

export function PastEvents() {
  const categories = ['All', ...Array.from(new Set(EVENTS.map((e) => e.category)))]
  const [category, setCategory] = useState('All')
  const list = EVENTS.filter((e) => category === 'All' || e.category === category).sort(
    (a, b) => (a.year + a.month < b.year + b.month ? 1 : -1),
  )

  return (
    <div className="page">
      <PageHead
        eyebrow="Past Events"
        title={<>A year, month by month.</>}
        lede="Elections, camps, sports days, health camps, festivals and the small ordinary days in between. Everything here is drawn from Disha Trust’s annual reports and school records."
        crumbs={[CRUMB, { label: 'Past Events' }]}
      />

      <section className="section shell">
        <div
          className="hero__actions"
          style={{ marginTop: 0, marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)' }}
          role="group"
          aria-label="Filter events by type"
        >
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`btn ${category === c ? 'btn--clay' : 'btn--ghost'}`}
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="gallery gallery--hero">
          {ARCHIVE.map((photo) => (
            <figure key={photo.src} data-reveal>
              <img src={img(photo.src)} alt={photo.alt} loading="lazy" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>

        <div className="timeline" style={{ marginTop: 'clamp(2.5rem, 5vw, 4rem)' }}>
          {list.map((event) => (
            <article className="timeline-item" key={event.title} data-reveal>
              <span className="timeline-item__year">
                {event.month} {event.year}
              </span>
              <h3>{event.title}</h3>
              <p>{event.text}</p>
            </article>
          ))}
        </div>

        <div className="notice" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
          <strong>Photo archive</strong>
          Our full photo archive — election posters, student council portraits, magazine pages
          and classroom walls — is being catalogued. Photographs of individual children are
          shared only with the school community’s consent.
        </div>
      </section>
    </div>
  )
}
