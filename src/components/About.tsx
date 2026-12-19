import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { metrics, profile } from '../data/content'
import { useEnv } from '../hooks/useEnv'
import { GlowCard, SectionLabel } from './ui'

gsap.registerPlugin(ScrollTrigger)

function Count({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const { reduced } = useEnv()
  useEffect(() => {
    const el = ref.current!
    const fmt = (n: number) => Math.round(n).toLocaleString('en-US') + suffix
    if (reduced) { el.textContent = fmt(value); return }
    el.textContent = fmt(0)
    const o = { v: 0 }
    const t = gsap.to(o, {
      v: value, duration: 1.8, ease: 'power2.out', onUpdate: () => (el.textContent = fmt(o.v)),
      scrollTrigger: { trigger: el, start: 'top 90%', once: true }
    })
    return () => { t.scrollTrigger?.kill(); t.kill() }
  }, [value, suffix, reduced])
  return <span ref={ref} />
}

export default function About() {
  const root = useRef<HTMLElement>(null)
  const { reduced } = useEnv()
  const words = profile.summary.split(' ')

  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      // Words light up one by one as the paragraph scrolls through the viewport.
      gsap.fromTo('.w', { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: '.about-text', start: 'top 80%', end: 'bottom 45%', scrub: true } })
      gsap.fromTo('.about-photo', { yPercent: -8 }, { yPercent: 8, ease: 'none',
        scrollTrigger: { trigger: '.about-photo-wrap', start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.utils.toArray<HTMLElement>('.metric').forEach((m, i) =>
        gsap.to(m, { y: i % 2 ? -8 : 8, duration: 2.5 + i * 0.3, ease: 'sine.inOut', yoyo: true, repeat: -1 }))
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={root} id="about" className="px-5 py-32 md:px-10">
      <SectionLabel>About</SectionLabel>
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <p className="about-text text-[clamp(1.6rem,3.2vw,3.2rem)] font-medium leading-[1.2] tracking-tight">
          {words.map((w, i) => <span key={i} className="w">{w}{' '}</span>)}
        </p>
        <div className="about-photo-wrap relative aspect-[4/5] max-w-md overflow-hidden rounded-3xl border border-fg/15 bg-fg/5">
          <div className="about-photo absolute inset-x-0 -inset-y-[8%]">
            {/* PLACEHOLDER: add your photo to /public and set profile.photo in content.ts */}
            <div className="grid h-full w-full place-items-center bg-gradient-to-br from-violet/40 to-transparent font-mono text-xs text-muted">profile photo placeholder</div>
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} loading="lazy"
              className="absolute inset-0 h-full w-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
          </div>
        </div>
      </div>
      <ul className="mt-20 grid grid-cols-2 gap-4 lg:grid-cols-5">
        {metrics.map((m) => (
          <li key={m.label} className="metric" aria-label={`${m.value}${m.suffix} ${m.label}`}>
            <GlowCard className="h-full p-5">
              <p aria-hidden className="text-4xl font-bold tracking-tighter text-accent md:text-5xl"><Count value={m.value} suffix={m.suffix} /></p>
              <p aria-hidden className="mt-3 text-sm text-muted">{m.label}</p>
            </GlowCard>
          </li>
        ))}
      </ul>
    </section>
  )
}
