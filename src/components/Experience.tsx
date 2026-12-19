import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { experience } from '../data/content'
import { useEnv } from '../hooks/useEnv'
import { GlowCard, SectionLabel } from './ui'

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const root = useRef<HTMLElement>(null)
  const { reduced } = useEnv()

  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      const svg = root.current!.querySelector('.tl-svg') as SVGElement
      const h = () => svg.getBoundingClientRect().height
      // The timeline line draws itself via stroke-dashoffset as the section scrolls.
      gsap.fromTo('.tl-line', { strokeDasharray: h, strokeDashoffset: h }, { strokeDashoffset: 0, ease: 'none',
        scrollTrigger: { trigger: '.tl-wrap', start: 'top 70%', end: 'bottom 60%', scrub: true, invalidateOnRefresh: true } })
      gsap.utils.toArray<HTMLElement>('.tl-item').forEach((item) => {
        gsap.from(item.querySelectorAll('.tl-bullet'), { opacity: 0, x: -30, stagger: 0.12, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 70%', toggleActions: 'play none none reverse' } })
      })
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={root} id="experience" className="px-5 py-32 md:px-10">
      <SectionLabel>Experience</SectionLabel>
      <div className="tl-wrap relative pl-10 md:pl-16">
        <svg aria-hidden className="tl-svg absolute left-2 top-0 h-full w-1 overflow-visible">
          <line x1="2" y1="0" x2="2" y2="100%" stroke="var(--fg)" strokeOpacity=".12" strokeWidth="2" />
          <line className="tl-line" x1="2" y1="0" x2="2" y2="100%" stroke="var(--accent)" strokeWidth="2" />
        </svg>
        {experience.map((e) => (
          <div key={e.role + e.period} className="tl-item relative">
            <span aria-hidden className="absolute -left-[2.45rem] top-2 h-3 w-3 rounded-full bg-accent md:-left-[4.45rem]" />
            <p className="font-mono text-sm text-accent">{e.period}</p>
            <h3 className="mt-2 text-3xl font-bold tracking-tighter md:text-5xl">{e.role}</h3>
            <p className="mt-1 text-muted">{e.company}</p>
            <GlowCard className="mt-6 max-w-3xl p-6">
              <ul className="space-y-3">
                {e.bullets.map((b) => (
                  <li key={b} className="tl-bullet flex gap-3"><span aria-hidden className="text-accent">+</span>{b}</li>
                ))}
              </ul>
            </GlowCard>
          </div>
        ))}
      </div>
    </section>
  )
}
