import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { skills } from '../data/content'
import { useEnv } from '../hooks/useEnv'
import { SectionLabel } from './ui'

const all = Object.values(skills).flat()

function Row({ reverse }: { reverse?: boolean }) {
  const items = reverse ? [...all].reverse() : all
  return (
    <div className={`marquee ${reverse ? 'rev' : ''}`}>
      {[0, 1].map((k) => (
        <div key={k} className="flex shrink-0 items-center gap-8 pr-8">
          {items.map((s) => (
            <span key={s + k} className={`whitespace-nowrap text-[clamp(2rem,6vw,5rem)] font-bold tracking-tighter ${reverse ? 'text-transparent' : ''}`}
              style={reverse ? { WebkitTextStroke: '1px var(--fg)' } : undefined}>{s}<span className="ml-8 text-accent">✦</span></span>
          ))}
        </div>
      ))}
    </div>
  )
}

export default function Skills() {
  const grid = useRef<HTMLDivElement>(null)
  const { fancy } = useEnv()

  // Chips push away from the cursor, then spring back.
  useEffect(() => {
    const g = grid.current
    if (!g || !fancy) return
    const chips = Array.from(g.querySelectorAll<HTMLElement>('.s-chip'))
    const set = chips.map((c) => ({ x: gsap.quickTo(c, 'x', { duration: 0.5, ease: 'power3' }), y: gsap.quickTo(c, 'y', { duration: 0.5, ease: 'power3' }) }))
    let bases: { x: number; y: number }[] = []
    const measure = () => {
      chips.forEach((c) => gsap.set(c, { x: 0, y: 0 }))
      const gr = g.getBoundingClientRect()
      bases = chips.map((c) => { const r = c.getBoundingClientRect(); return { x: r.left - gr.left + r.width / 2, y: r.top - gr.top + r.height / 2 } })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(g)
    const move = (e: PointerEvent) => {
      const gr = g.getBoundingClientRect()
      const px = e.clientX - gr.left, py = e.clientY - gr.top
      bases.forEach((b, i) => {
        const dx = b.x - px, dy = b.y - py, d = Math.hypot(dx, dy), R = 150
        if (d < R && d > 0) { const f = (1 - d / R) * 70; set[i].x((dx / d) * f); set[i].y((dy / d) * f) }
        else { set[i].x(0); set[i].y(0) }
      })
    }
    const leave = () => set.forEach((s) => { s.x(0); s.y(0) })
    g.addEventListener('pointermove', move)
    g.addEventListener('pointerleave', leave)
    return () => { ro.disconnect(); g.removeEventListener('pointermove', move); g.removeEventListener('pointerleave', leave) }
  }, [fancy])

  return (
    <section id="skills" className="py-32">
      <div className="px-5 md:px-10"><SectionLabel>Skills</SectionLabel></div>
      <div aria-hidden className="space-y-4 overflow-hidden">
        <Row />
        <Row reverse />
      </div>
      <div ref={grid} className="mt-20 grid gap-10 px-5 md:grid-cols-2 md:px-10 lg:grid-cols-3">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <h3 className="mb-3 font-mono text-xs text-muted">{group}</h3>
            <ul className="flex flex-wrap gap-2">
              {items.map((s) => (
                <li key={s} className="s-chip rounded-full border border-fg/20 bg-fg/5 px-4 py-2 text-sm will-change-transform">{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
