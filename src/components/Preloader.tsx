import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { profile } from '../data/content'
import { useEnv } from '../hooks/useEnv'

/** Counter 0→100, name letters morph from outline to fill, then a curtain wipe reveals the page. */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const num = useRef<HTMLSpanElement>(null)
  const { reduced } = useEnv()

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const finish = () => { document.body.style.overflow = ''; onDone() }
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.to(root.current, { opacity: 0, duration: 0.4, delay: 0.3, onComplete: finish })
        return
      }
      const count = { v: 0 }
      const tl = gsap.timeline({ onComplete: finish })
      tl.from('.pl-letter', { yPercent: 100, stagger: 0.04, duration: 0.7, ease: 'power4.out' })
        .to(count, { v: 100, duration: 1.8, ease: 'power2.inOut',
          onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(count.v)).padStart(3, '0') } }, 0.2)
        .to('.pl-letter', { color: 'var(--accent)', webkitTextStrokeWidth: 0, stagger: 0.03, duration: 0.3 }, '-=0.8')
        .to('.pl-inner', { yPercent: -30, opacity: 0, duration: 0.5, ease: 'power3.in' }, '+=0.2')
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'power4.inOut' }, '-=0.2')
    }, root)
    return () => { ctx.revert(); document.body.style.overflow = '' }
  }, [reduced, onDone])

  return (
    <div ref={root} role="status" aria-label="Loading"
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-bg" style={{ clipPath: 'inset(0 0 0% 0)' }}>
      <div className="pl-inner flex flex-col items-center">
        <h1 className="flex overflow-hidden text-[clamp(2rem,8vw,6rem)] font-bold tracking-tighter" aria-label={profile.name}>
          {profile.name.split('').map((c, i) => (
            <span key={i} aria-hidden className="pl-letter inline-block text-transparent"
              style={{ WebkitTextStroke: '1px var(--fg)', whiteSpace: 'pre' }}>{c}</span>
          ))}
        </h1>
        <span ref={num} className="mt-6 font-mono text-sm text-muted">000</span>
      </div>
    </div>
  )
}
