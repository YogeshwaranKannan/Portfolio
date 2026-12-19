import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useEnv } from '../hooks/useEnv'

/** Blend-mode dot + trailing follower. Add data-cursor="View" to any element for a label bubble. */
export default function Cursor() {
  const { fancy } = useEnv()
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')

  useEffect(() => {
    if (!fancy) return
    document.body.classList.add('has-cursor')
    const ctx = gsap.context(() => {
      gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50 })
      const dx = gsap.quickTo(dot.current, 'x', { duration: 0.1 })
      const dy = gsap.quickTo(dot.current, 'y', { duration: 0.1 })
      const rx = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' })
      const ry = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' })
      const move = (e: PointerEvent) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY) }
      const over = (e: PointerEvent) => {
        const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], a, button')
        const text = t?.dataset.cursor ?? ''
        setLabel(text)
        gsap.to(ring.current, { scale: t ? (text ? 2.6 : 1.7) : 1, duration: 0.3 })
      }
      window.addEventListener('pointermove', move)
      window.addEventListener('pointerover', over)
      return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerover', over) }
    })
    return () => { ctx.revert(); document.body.classList.remove('has-cursor') }
  }, [fancy])

  if (!fancy) return null
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100] mix-blend-difference">
      <div ref={dot} className="fixed left-0 top-0 h-2 w-2 rounded-full bg-white will-change-transform" />
      <div ref={ring} className="fixed left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-white will-change-transform">
        <span className="font-mono text-[5px] text-white">{label}</span>
      </div>
    </div>
  )
}
