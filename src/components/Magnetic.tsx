import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useEnv } from '../hooks/useEnv'

/** Wraps a child so it drifts toward the cursor and springs back on leave. No-op on touch / reduced motion. */
export default function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { fancy } = useEnv()

  useEffect(() => {
    const el = ref.current
    if (!el || !fancy) return
    const x = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'elastic.out(1, 0.4)' })
    const y = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'elastic.out(1, 0.4)' })
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      x((e.clientX - (r.left + r.width / 2)) * strength)
      y((e.clientY - (r.top + r.height / 2)) * strength)
    }
    const leave = () => { x(0); y(0) }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, [fancy, strength])

  return <div ref={ref} className="inline-block will-change-transform">{children}</div>
}
