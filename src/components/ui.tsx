import { useRef } from 'react'

/** Glass card; sets --mx/--my so the CSS gradient border tracks the pointer. */
export function GlowCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect()
    ref.current!.style.setProperty('--mx', `${e.clientX - r.left}px`)
    ref.current!.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return <div ref={ref} onPointerMove={move} className={`glow-card ${className}`}>{children}</div>
}

export const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-10 font-mono text-sm text-muted">{children}</h2>
)
