import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEnv } from '../hooks/useEnv'

gsap.registerPlugin(ScrollTrigger)
export let lenis: Lenis | null = null

/** Lenis wired into the GSAP ticker so ScrollTrigger stays in sync. Disabled for reduced motion. */
export default function SmoothScroll() {
  const { reduced } = useEnv()
  useEffect(() => {
    if (reduced) return
    const l = new Lenis({ lerp: 0.1, smoothWheel: true })
    lenis = l
    l.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => l.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis = null }
  }, [reduced])
  return null
}

export function scrollToHash(href: string, immediate = false) {
  const el = document.querySelector(href) as HTMLElement | null
  if (!el) return
  lenis ? lenis.scrollTo(el, { duration: 1.4, immediate }) : el.scrollIntoView()
}
