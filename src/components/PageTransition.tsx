import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useEnv } from '../hooks/useEnv'
import { scrollToHash } from './SmoothScroll'

let run: ((href: string) => void) | null = null

/** Menu navigation: a curtain wipes up, the page jumps while covered, then the curtain lifts. */
export const jumpTo = (href: string) => (run ? run(href) : scrollToHash(href))

export default function PageTransition() {
  const [on, setOn] = useState(false)
  const { reduced } = useEnv()

  useEffect(() => {
    run = (href) => {
      if (reduced) return scrollToHash(href, true)
      setOn(true)
      setTimeout(() => scrollToHash(href, true), 500)
      setTimeout(() => setOn(false), 650)
    }
    return () => { run = null }
  }, [reduced])

  return (
    <AnimatePresence>
      {on && (
        <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-[66] bg-accent"
          initial={{ scaleY: 0, originY: 1 }} animate={{ scaleY: 1 }} exit={{ scaleY: 0, originY: 0 }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }} />
      )}
    </AnimatePresence>
  )
}
