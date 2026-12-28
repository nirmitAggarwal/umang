import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ROAD_MILESTONES } from '../content/umang'

gsap.registerPlugin(ScrollTrigger)

const VIEW_W = 1200
const VIEW_H = 1000

/** Row 1 travels left→right, row 2 right→left, row 3 left→right. */
const STOPS = [
  { x: 180, y: 150 },
  { x: 600, y: 150 },
  { x: 1020, y: 150 },
  { x: 1020, y: 500 },
  { x: 600, y: 500 },
  { x: 180, y: 500 },
  { x: 180, y: 850 },
  { x: 600, y: 850 },
  { x: 1020, y: 850 },
]

const ROAD =
  'M 180 150 H 1020 C 1150 150 1150 500 1020 500 H 180 C 50 500 50 850 180 850 H 1020'

const SUMMARY = [
  { range: '2012–2017', text: 'Early community work and school experiments.', tone: 'clay' },
  { range: '2018–2023', text: 'A democratic school; student agency grows.', tone: 'forest' },
  { range: '2024', text: 'Reaching children left out of school.', tone: 'marigold' },
  { range: '2025–2026', text: 'An integrated rural education model.', tone: 'earth' },
]

function CarIcon() {
  return (
    <svg viewBox="0 0 64 108" role="presentation" focusable="false">
      {/* soft shadow drawn in the SVG; a CSS drop-shadow repaints on every car move */}
      <ellipse cx="32" cy="103" rx="24" ry="5" fill="rgba(26,38,32,0.10)" />
      <ellipse cx="32" cy="103" rx="18" ry="3" fill="rgba(26,38,32,0.16)" />
      <rect x="3" y="18" width="8" height="19" rx="3.5" fill="var(--ink)" />
      <rect x="53" y="18" width="8" height="19" rx="3.5" fill="var(--ink)" />
      <rect x="3" y="71" width="8" height="19" rx="3.5" fill="var(--ink)" />
      <rect x="53" y="71" width="8" height="19" rx="3.5" fill="var(--ink)" />
      <rect x="9" y="4" width="46" height="100" rx="17" fill="var(--clay)" />
      <rect x="14" y="20" width="36" height="12" rx="5" fill="var(--paper)" opacity="0.72" />
      <rect x="13" y="37" width="38" height="28" rx="7" fill="var(--clay-deep)" opacity="0.55" />
      <rect x="14" y="69" width="36" height="15" rx="6" fill="var(--paper)" opacity="0.9" />
      <rect x="14" y="60" width="7" height="3" rx="1.5" fill="var(--paper)" opacity="0.5" />
      <rect x="43" y="60" width="7" height="3" rx="1.5" fill="var(--paper)" opacity="0.5" />
      <rect x="14" y="99" width="10" height="5" rx="2.5" fill="var(--marigold)" />
      <rect x="40" y="99" width="10" height="5" rx="2.5" fill="var(--marigold)" />
      <rect x="28" y="88" width="8" height="9" rx="1" fill="var(--paper)" opacity="0.45" />
    </svg>
  )
}

type RoadJourneyProps = {
  /** Homepage shows the four era summaries and the link to the full story. */
  showSummary?: boolean
  /** The History page already has its own hero heading. */
  showHeading?: boolean
}

export function RoadJourney({ showSummary = false, showHeading = true }: RoadJourneyProps) {
  const [active, setActive] = useState(0)
  const [complete, setComplete] = useState(false)

  const sectionRef = useRef<HTMLElement | null>(null)
  const mapRef = useRef<HTMLDivElement | null>(null)
  const pathRef = useRef<SVGPathElement | null>(null)
  const edgeRef = useRef<SVGPathElement | null>(null)
  const carRef = useRef<HTMLDivElement | null>(null)
  const meterRef = useRef<HTMLSpanElement | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    const map = mapRef.current
    const path = pathRef.current
    const edge = edgeRef.current
    const car = carRef.current
    if (!section || !map || !path || !edge || !car) return

    const total = ROAD_MILESTONES.length
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      setActive(total - 1)
      if (meterRef.current) meterRef.current.style.transform = 'scaleX(1)'
      return
    }

    const setMeter = (progress: number) => {
      if (meterRef.current) meterRef.current.style.transform = `scaleX(${progress})`
    }

    const mm = gsap.matchMedia()
    let lastIndex = -1
    let wasComplete = false

    const syncUi = (index: number, progress: number) => {
      if (index !== lastIndex) {
        lastIndex = index
        setActive(index)
      }
      setMeter(progress)
      const done = progress > 0.965
      if (done !== wasComplete) {
        wasComplete = done
        setComplete(done)
      }
    }

    mm.add('(min-width: 900px)', () => {
      const length = path.getTotalLength()
      const line = map.querySelector<SVGPathElement>('.road-journey__road-line')

      // Find where each milestone actually sits along the drawn path so the
      // car activates a year exactly when it reaches that marker.
      const nearestLength = (x: number, y: number) => {
        let best = 0
        let bestDistance = Infinity
        for (let i = 0; i <= 500; i += 1) {
          const at = (length * i) / 500
          const point = path.getPointAtLength(at)
          const distance = (point.x - x) ** 2 + (point.y - y) ** 2
          if (distance < bestDistance) {
            bestDistance = distance
            best = at
          }
        }
        return best
      }
      const stopLengths = STOPS.slice(0, total).map((stop) => nearestLength(stop.x, stop.y))

      gsap.set([edge, path], { strokeDasharray: 1, strokeDashoffset: 1 })
      gsap.to([edge, path], {
        strokeDashoffset: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: map, start: 'top bottom', once: true },
      })
      if (line) {
        gsap.fromTo(
          line,
          { autoAlpha: 0 },
          {
            autoAlpha: 0.55,
            duration: 0.3,
            delay: 0.3,
            ease: 'power2.out',
            scrollTrigger: { trigger: map, start: 'top bottom', once: true },
          },
        )
      }

      // viewBox units -> pixels; only re-measured on refresh/resize
      let scale = 1
      const measure = () => {
        scale = map.clientWidth / VIEW_W
      }

      const move = (progress: number) => {
        const distance = progress * length
        const point = path.getPointAtLength(distance)
        const ahead = path.getPointAtLength(Math.min(length, distance + 3))
        const angle = (Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180) / Math.PI

        gsap.set(car, {
          x: point.x * scale,
          y: point.y * scale,
          rotation: angle + 90,
          xPercent: -50,
          yPercent: -50,
        })

        let index = 0
        for (let i = 0; i < stopLengths.length; i += 1) {
          if (distance >= stopLengths[i] - 1) index = i
        }
        syncUi(index, progress)
      }

      const proxy = { p: 0 }
      const smooth = (progress: number) => {
        gsap.to(proxy, {
          p: progress,
          duration: 0.4,
          ease: 'power2.out',
          overwrite: true,
          onUpdate: () => move(proxy.p),
        })
      }

      measure()
      move(0)
      ScrollTrigger.create({
        trigger: map,
        start: 'top 68%',
        end: 'bottom 58%',
        onUpdate: (self) => smooth(self.progress),
        onRefresh: (self) => {
          measure()
          gsap.killTweensOf(proxy)
          proxy.p = self.progress
          move(self.progress)
        },
      })
    })

    mm.add('(max-width: 899px)', () => {
      const stopEls = gsap.utils.toArray<HTMLElement>('.road-stop', map)

      gsap.set(car, {
        left: 'var(--rail-x)',
        top: 0,
        rotation: 180,
        xPercent: -50,
        yPercent: -50,
      })

      let centres: number[] = []
      const measure = () => {
        centres = stopEls.map((stop) => {
          const dot = stop.querySelector<HTMLElement>('.road-stop__dot')
          return stop.offsetTop + (dot?.offsetTop ?? 0) + (dot?.offsetHeight ?? 14) / 2
        })
      }

      const move = (progress: number) => {
        const first = centres[0] ?? 0
        const last = centres[centres.length - 1] ?? first
        const y = first + (last - first) * progress

        gsap.set(car, { y })

        let index = 0
        for (let i = 0; i < centres.length; i += 1) {
          if (y >= centres[i] - 6) index = i
        }
        syncUi(index, progress)
      }

      const proxy = { p: 0 }
      const smooth = (progress: number) => {
        gsap.to(proxy, {
          p: progress,
          duration: 0.4,
          ease: 'power2.out',
          overwrite: true,
          onUpdate: () => move(proxy.p),
        })
      }

      measure()
      move(0)
      ScrollTrigger.create({
        trigger: map,
        start: 'top 72%',
        end: 'bottom 68%',
        onUpdate: (self) => smooth(self.progress),
        onRefresh: (self) => {
          measure()
          gsap.killTweensOf(proxy)
          proxy.p = self.progress
          move(self.progress)
        },
      })
    })

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 320)
    let cancelled = false
    // Webfonts can change milestone heights after first paint; recalculate the
    // mobile car positions once they settle.
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh()
    })

    return () => {
      cancelled = true
      window.clearTimeout(refresh)
      mm.revert()
    }
  }, [])

  return (
    <section className="road-journey" ref={sectionRef} id="journey" data-complete={complete}>
      <div className="shell">
        {showHeading && (
          <header className="road-journey__head">
            <p className="eyebrow" data-reveal>
              Our journey at a glance
            </p>
            <h2 className="road-journey__title" data-reveal data-reveal-delay="0.05">
              From one classroom to a <em>community of learning</em>
            </h2>
            <p className="road-journey__lede" data-reveal data-reveal-delay="0.1">
              From 32 children and 2 teachers in 2012 to a growing rural learning ecosystem in
              2026. Every milestone represents a step towards making education accessible to all.
            </p>
          </header>
        )}

        <div className="road-journey__hud" aria-live="polite">
          <div className="road-journey__hud-current">
            <span className="road-journey__hud-label">Now passing</span>
            <span className="road-journey__hud-year">{ROAD_MILESTONES[active].year}</span>
            <span className="road-journey__hud-stop">{ROAD_MILESTONES[active].title}</span>
          </div>
          <div className="road-journey__meter" aria-hidden="true">
            <span ref={meterRef} />
          </div>
          <span className="road-journey__count">
            {String(active + 1).padStart(2, '0')} / {String(ROAD_MILESTONES.length).padStart(2, '0')}
          </span>
        </div>

        <div className="road-journey__map" ref={mapRef}>
          <svg
            className="road-journey__road"
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
            focusable="false"
          >
            <path className="road-journey__road-edge" d={ROAD} ref={edgeRef} pathLength={1} />
            <path className="road-journey__road-fill" d={ROAD} ref={pathRef} pathLength={1} />
            <path className="road-journey__road-line" d={ROAD} />
          </svg>

          <div className="road-journey__car" ref={carRef} aria-hidden="true">
            <CarIcon />
          </div>

          <ol className="road-journey__stops" aria-label="Milestones from 2012 to 2026">
            {ROAD_MILESTONES.map((entry, index) => (
              <li
                className="road-stop"
                key={entry.year}
                style={
                  {
                    '--stop-x': `${(STOPS[index].x / VIEW_W) * 100}%`,
                    '--stop-y': `${(STOPS[index].y / VIEW_H) * 100}%`,
                  } as CSSProperties
                }
                data-state={
                  index < active ? 'passed' : index === active ? 'active' : 'ahead'
                }
              >
                <span className="road-stop__dot" aria-hidden="true" />
                <div className="road-stop__text">
                  <span className="road-stop__year">{entry.year}</span>
                  <h3>{entry.title}</h3>
                  <p>{entry.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <span className="road-journey__finish" aria-hidden="true">
            <span className="road-journey__finish-arrow">→</span>
          </span>
        </div>

        <p className="road-journey__final">
          <span>One classroom. A growing community.</span>
          A future without limits.
        </p>

        {showSummary && (
          <>
            <div className="road-journey__summary">
              {SUMMARY.map((item) => (
                <article
                  className={`road-summary road-summary--${item.tone}`}
                  key={item.range}
                  data-reveal
                >
                  <span className="road-summary__range">{item.range}</span>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
            <div className="road-journey__cta">
              <Link className="btn btn--clay" to="/umang/history">
                Explore Our Full Journey <span aria-hidden="true">→</span>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
