import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { nav, profile } from '../data/content'
import { lenis } from './SmoothScroll'
import { jumpTo } from './PageTransition'
import ThemeToggle from './ThemeToggle'

export default function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [])
  useEffect(() => {
    open ? lenis?.stop() : lenis?.start()
    // Keep keyboard and screen-reader focus inside the menu while it is open.
    document.getElementById('main')?.toggleAttribute('inert', open)
    if (open) setTimeout(() => document.querySelector<HTMLElement>('#menu a')?.focus(), 350)
  }, [open])

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    jumpTo(href)
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[70] flex items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" onClick={go('#top')} className="font-mono text-sm" data-cursor="Home">{profile.name}</a>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu"
            className="h-10 rounded-full border border-fg/20 px-5 font-mono text-sm hover:border-accent">
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav id="menu" aria-label="Main"
            initial={{ clipPath: 'circle(0% at 95% 5%)' }}
            animate={{ clipPath: 'circle(150% at 95% 5%)' }}
            exit={{ clipPath: 'circle(0% at 95% 5%)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[65] flex flex-col justify-center bg-bg px-6 md:px-16">
            <ul className="space-y-1">
              {nav.map((n, i) => (
                <li key={n.href} className="overflow-hidden">
                  <motion.a href={n.href} onClick={go(n.href)}
                    initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '110%' }}
                    transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="block text-[clamp(2.5rem,9vw,7rem)] font-bold leading-[1.05] tracking-tighter hover:text-accent">
                    {n.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <p className="mt-10 font-mono text-sm text-muted">{profile.email}</p>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
