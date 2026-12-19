import { useEffect, useState } from 'react'

const q = (query: string) => typeof window !== 'undefined' && window.matchMedia(query).matches

/** Reduced-motion, touch and low-power signals used to gate heavy effects. */
export function useEnv() {
  const [env, setEnv] = useState(() => ({
    reduced: q('(prefers-reduced-motion: reduce)'),
    touch: q('(hover: none), (pointer: coarse)'),
    lowPower:
      ((navigator as any).deviceMemory ?? 8) <= 2 || (navigator.hardwareConcurrency ?? 8) <= 2
  }))
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setEnv((e) => ({ ...e, reduced: m.matches }))
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return { ...env, fancy: !env.reduced && !env.touch && !env.lowPower }
}
