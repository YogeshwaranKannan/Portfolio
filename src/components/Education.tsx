import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { certifications, education } from '../data/content'
import { useEnv } from '../hooks/useEnv'
import { GlowCard, SectionLabel } from './ui'

gsap.registerPlugin(ScrollTrigger)

export default function Education() {
  const root = useRef<HTMLElement>(null)
  const { reduced } = useEnv()

  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.edu-card').forEach((c) =>
        gsap.from(c, { rotationX: -60, y: 80, opacity: 0, transformPerspective: 1000, transformOrigin: '50% 0', duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: c, start: 'top 85%', toggleActions: 'play none none reverse' } }))
    }, root)
    return () => ctx.revert()
  }, [reduced])

  const cards = [
    ...education.map((e) => ({ k: e.title, body: (<><h3 className="text-3xl font-bold tracking-tighter md:text-5xl">{e.title}</h3><p className="mt-2 text-muted">{e.place}</p><p className="mt-6 font-mono text-sm text-accent">{e.period}</p></>) })),
    { k: 'certs', body: (<><h3 className="text-3xl font-bold tracking-tighter md:text-5xl">Certifications</h3><ul className="mt-4 space-y-2 text-muted">{certifications.map((c) => <li key={c} className="flex gap-2"><span aria-hidden className="text-accent">+</span>{c}</li>)}</ul></>) }
  ]

  return (
    <section ref={root} id="education" className="px-5 py-32 md:px-10">
      <SectionLabel>Education &amp; certifications</SectionLabel>
      <div className="space-y-24 md:space-y-[30vh]">
        {cards.map((c, i) => (
          <div key={c.k} className="edu-card sticky" style={{ top: `${6 + i * 1.5}rem` }}>
            <GlowCard className="max-w-4xl bg-bg p-8 md:p-12">{c.body}</GlowCard>
          </div>
        ))}
      </div>
    </section>
  )
}
