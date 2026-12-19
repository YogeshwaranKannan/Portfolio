import { useState } from 'react'

/** Light/dark toggle with a circular reveal from the click point (View Transitions API, graceful fallback). */
export default function ThemeToggle() {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light')
  const toggle = (e: React.MouseEvent) => {
    const next = !light
    const apply = () => {
      document.documentElement.dataset.theme = next ? 'light' : 'dark'
      setLight(next)
      try { localStorage.setItem('theme', next ? 'light' : 'dark') } catch { /* storage unavailable */ }
    }
    const doc = document as any
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!doc.startViewTransition || reduced) return apply()
    const { clientX: x, clientY: y } = e
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    doc.startViewTransition(apply).ready.then(() =>
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
      )
    )
  }
  return (
    <button onClick={toggle} aria-label={`Switch to ${light ? 'dark' : 'light'} theme`}
      className="grid h-10 w-10 place-items-center rounded-full border border-fg/20 text-sm hover:border-accent">
      <span aria-hidden>{light ? '☾' : '☀'}</span>
    </button>
  )
}
