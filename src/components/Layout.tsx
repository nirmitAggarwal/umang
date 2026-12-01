import { useEffect, useRef, type ReactNode, type RefObject } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Header } from './Header'
import { Footer } from './Footer'

gsap.registerPlugin(ScrollTrigger)

type PageFrameRef = RefObject<HTMLDivElement | null>

function usePageFlow(frameRef: PageFrameRef) {
  const { pathname } = useLocation()

  // Track the previous path so we know when React Router changes the page.
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(window as any).__umangPreviousPath = (window as any).__umangPreviousPath ?? pathname
  }, [])

  // Animate the new frame in once the route has changed and the frame is
  // painted. The layout stays one continuous plane, so the transition feels
  // like the next set of pieces snapping into the same surface.
  useEffect(() => {
    if (
      !frameRef.current ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const frame = frameRef.current
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const previousPath = (window as any).__umangPreviousPath
    const entering = previousPath && previousPath !== pathname

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(window as any).__umangPreviousPath = pathname

    if (!entering) {
      // Initial paint: place the frame without an entrance so SSR matches
      // the client on first load.
      gsap.set(frame, { opacity: 1, y: 0, scale: 1, clearProps: 'transform' })
      return
    }

    // Give React one frame to paint the new page content, then animate the
    // whole frame in on the same plane.
    const raf = requestAnimationFrame(() => {
      gsap.fromTo(
        frame,
        { opacity: 0, y: 6, scale: 0.992 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.72,
          ease: 'power3.inOut',
          onComplete: () => {
            gsap.set(frame, { clearProps: 'transform' })
          },
        },
      )
    })

    return () => cancelAnimationFrame(raf)
  }, [pathname, frameRef])

  // Resolve the browser's scroll position after the transition finishes,
  // so the new page lands at the top of the same plane.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
}

function useScrollEffects(scope: RefObject<HTMLDivElement | null>) {
  const { pathname } = useLocation()

  useEffect(() => {
    if (!scope.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // A background tab throttles rAF, which would leave revealed content invisible.
    if (document.hidden) return

    const ctx = gsap.context(() => {
      // Idle in-page reveals that ScrollTrigger fires once the elements
      // scroll into the viewport.
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        const delay = Number(el.dataset.revealDelay ?? 0)
        const clip = el.dataset.clip === 'true'
        if (clip) {
          gsap.fromTo(
            el,
            { clipPath: 'inset(0 100% 0 0)', autoAlpha: 1 },
            {
              clipPath: 'inset(0 0% 0 0)',
              duration: 1.3,
              delay,
              ease: 'power3.inOut',
              scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            },
          )
          return
        }
        gsap.fromTo(
          el,
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.1,
            delay,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          },
        )
      })

      // Staggered text reveals for elements with data-stagger
      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((el) => {
        const children = Array.from(el.children) as HTMLElement[]
        gsap.fromTo(
          children,
          { y: 30, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          },
        )
      })

      // Parallax images that stay tied to the page scroll.
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const strength = Number(el.dataset.parallax ?? 10)
        gsap.fromTo(
          el,
          { yPercent: -strength / 2 },
          {
            yPercent: strength / 2,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })
    }, scope)

    return () => ctx.revert()
  }, [pathname, scope])
}

export function Layout({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const frameRef = useRef<HTMLDivElement | null>(null)
  usePageFlow(frameRef)
  useScrollEffects(ref)

  return (
    <div ref={ref}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" ref={frameRef} className="page-frame">
        {children}
      </main>
      <Footer />
    </div>
  )
}
