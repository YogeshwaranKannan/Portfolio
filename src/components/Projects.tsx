import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/content'
import ArchDiagram from './ArchDiagram'

gsap.registerPlugin(ScrollTrigger)
const Q = '(min-width: 768px) and (prefers-reduced-motion: no-preference)'

function useHorizontal() {
  const [h, setH] = useState(() => window.matchMedia(Q).matches)
  useEffect(() => {
    const m = window.matchMedia(Q)
    const f = () => setH(m.matches)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [])
  return h
}

export default function Projects() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const horiz = useHorizontal()

  useLayoutEffect(() => {
    if (!horiz) return
    const ctx = gsap.context(() => {
      const t = track.current!
      const dist = () => t.scrollWidth - window.innerWidth
      const tween = gsap.to(t, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: root.current, pin: true, scrub: 1, end: () => '+=' + dist(), invalidateOnRefresh: true,
          onUpdate: (s) => { if (bar.current) bar.current.style.transform = `scaleX(${s.progress})` }
        }
      })
      gsap.utils.toArray<HTMLElement>('.p-panel').forEach((p, i) => {
        // First panel plays when the section nears the viewport; later ones as they slide in.
        const trig = i === 0
          ? { trigger: root.current, start: 'top 60%' }
          : { trigger: p, containerAnimation: tween, start: 'left 65%' }
        gsap.timeline({ scrollTrigger: { ...trig, toggleActions: 'play none none reverse' } })
          .fromTo(p.querySelector('.p-media'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power4.inOut' })
          .from(p.querySelector('.p-name'), { yPercent: 110, duration: 0.9, ease: 'power4.out' }, 0.1)
          .from(p.querySelectorAll('.p-chip'), { x: 260, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.04 }, 0.3)
          .from(p.querySelectorAll('.d-node'), { scale: 0.6, opacity: 0, stagger: 0.12, duration: 0.5, ease: 'back.out(2)' }, 0.7)
          .fromTo(p.querySelectorAll('.d-arrow path'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.12, duration: 0.5 }, 0.8)

        // Parallax layers: ghost title and media image drift at different speeds.
        const scrub = { trigger: p, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true }
        gsap.fromTo(p.querySelector('.p-ghost'), { xPercent: -10 }, { xPercent: 10, ease: 'none', scrollTrigger: scrub })
        gsap.fromTo(p.querySelector('.p-media-inner'), { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: scrub })
      })
    }, root)
    return () => ctx.revert()
  }, [horiz])

  return (
    <section ref={root} id="projects" aria-label="Projects" className={horiz ? 'relative h-screen overflow-hidden' : 'relative'}>
      <h2 className={horiz ? 'sr-only' : 'px-5 pb-2 pt-20 font-mono text-sm text-muted'}>Selected work</h2>
      <div ref={track} className={horiz ? 'flex h-full w-max' : 'flex flex-col'}>
        {projects.map((p) => (
          <article key={p.id} className={`p-panel relative overflow-hidden px-5 md:px-10 ${horiz ? 'h-screen w-screen shrink-0 pb-16 pt-24' : 'py-14'}`}>
            <span aria-hidden className="p-ghost pointer-events-none absolute bottom-[-4vw] left-0 whitespace-nowrap text-[24vw] font-bold leading-none tracking-tighter text-transparent"
              style={{ WebkitTextStroke: '1px color-mix(in srgb, var(--fg) 12%, transparent)' }}>{p.name}</span>

            <div className="relative grid h-full gap-8 md:grid-cols-2 md:gap-12">
              <div className="flex flex-col justify-center">
                <div className="overflow-hidden pb-1">
                  <h3 className="p-name text-[clamp(2.5rem,6vw,6rem)] font-bold leading-none tracking-tighter">{p.name}</h3>
                </div>
                <p className="mt-2 text-lg text-muted">{p.subtitle}</p>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" data-cursor="Visit"
                    className="mt-3 w-fit font-mono text-sm text-accent underline underline-offset-4">
                    {p.link.replace('https://', '')}
                  </a>
                )}
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
                  {p.stack.map((s) => (
                    <li key={s} className="p-chip rounded-full border border-fg/20 px-3 py-1 font-mono text-xs">{s}</li>
                  ))}
                </ul>
                <ul className="mt-5 grid max-w-2xl gap-x-8 gap-y-1.5 text-sm text-muted xl:grid-cols-2">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2"><span aria-hidden className="text-accent">+</span>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-center gap-6">
                <div className="p-media relative aspect-video overflow-hidden rounded-2xl border border-fg/15 bg-fg/5" data-cursor="View">
                  <div className="p-media-inner absolute inset-y-0 -inset-x-[8%]">
                    {/* PLACEHOLDER: drop a screenshot into /public and set `media` in content.ts. Hidden if missing. */}
                    <div className="grid h-full w-full place-items-center bg-gradient-to-br from-violet/30 to-transparent font-mono text-xs text-muted">
                      {p.name} screenshot / video placeholder
                    </div>
                    <img src={p.media} alt={`${p.name} screenshot`} loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
                  </div>
                </div>
                <ArchDiagram rows={p.diagram} />
              </div>
            </div>
          </article>
        ))}
      </div>

      {horiz && (
        <>
          <p className="absolute bottom-5 left-10 font-mono text-xs text-muted">Selected work</p>
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-fg/10">
            <div ref={bar} className="h-full origin-left bg-accent" style={{ transform: 'scaleX(0)' }} />
          </div>
        </>
      )}
    </section>
  )
}
