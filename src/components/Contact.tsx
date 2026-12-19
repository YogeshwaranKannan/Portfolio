import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '../data/content'
import { useEnv } from '../hooks/useEnv'
import Magnetic from './Magnetic'
import { GlowCard, SectionLabel } from './ui'

gsap.registerPlugin(ScrollTrigger)
const GLYPHS = '!<>-_\\/[]{}—=+*^?#'

function scramble(el: HTMLElement, text: string) {
  const o = { p: 0 }
  return gsap.to(o, {
    p: 1, duration: 1.2, ease: 'none',
    onUpdate: () => {
      const n = Math.floor(o.p * text.length)
      el.textContent = text.slice(0, n) + text.slice(n).replace(/\S/g, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)])
    },
    onComplete: () => { el.textContent = text }
  })
}

const lines = ['Let’s build', 'something']

export default function Contact() {
  const head = useRef<HTMLHeadingElement>(null)
  const { reduced } = useEnv()
  const [toast, setToast] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | 'config'>('idle')

  useEffect(() => {
    if (reduced) return
    const els = Array.from(head.current!.querySelectorAll<HTMLElement>('[data-scramble]'))
    const run = () => els.forEach((el) => scramble(el, el.dataset.scramble!))
    const st = ScrollTrigger.create({ trigger: head.current, start: 'top 80%', once: true, onEnter: run })
    const h = head.current!
    h.addEventListener('pointerenter', run)
    return () => { st.kill(); h.removeEventListener('pointerenter', run) }
  }, [reduced])

  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email) } catch { /* clipboard blocked: toast still confirms the address */ }
    setToast(true)
    setTimeout(() => setToast(false), 2200)
  }

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (profile.formEndpoint.includes('YOUR_FORM_ID')) return setStatus('config')
    setStatus('sending')
    try {
      const res = await fetch(profile.formEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(e.currentTarget) })
      if (!res.ok) throw new Error()
      setStatus('sent')
      e.currentTarget.reset()
    } catch { setStatus('error') }
  }

  const field = 'w-full rounded-xl border border-fg/20 bg-transparent px-4 py-3 outline-none focus:border-accent'
  const msg = { config: 'Form endpoint not set yet: add your Formspree URL in content.ts.', sent: 'Thanks, message sent.', error: 'Something went wrong. Please email me directly.', sending: 'Sending…', idle: '' }[status]

  return (
    <section id="contact" className="px-5 py-32 md:px-10">
      <SectionLabel>Contact</SectionLabel>
      <h2 ref={head} aria-label="Let’s build something" className="text-[clamp(3rem,11vw,11rem)] font-bold leading-[0.9] tracking-tighter">
        {lines.map((l) => <span key={l} aria-hidden data-scramble={l} className="block">{l}</span>)}
      </h2>

      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-8">
          <Magnetic>
            <button onClick={copy} data-cursor="Copy" className="rounded-full bg-accent px-8 py-5 text-lg font-medium text-[color:var(--on-accent)] md:text-2xl">
              {profile.email}
            </button>
          </Magnetic>
          <ul className="flex flex-wrap gap-3 font-mono text-sm">
            {[['LinkedIn', profile.linkedin], ['GitHub', profile.github], ['Email', `mailto:${profile.email}`], ['Call', `tel:+91${profile.phone}`]].map(([l, h]) => (
              <li key={l}><a href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                className="inline-block rounded-full border border-fg/20 px-5 py-2 hover:border-accent hover:text-accent">{l}</a></li>
            ))}
          </ul>
          {/* PLACEHOLDER: add your resume PDF to /public/resume.pdf */}
          <a href={profile.resume} download className="font-mono text-sm text-accent underline underline-offset-4">Download resume (PDF)</a>
        </div>

        <GlowCard className="p-6 md:p-8">
          <form onSubmit={submit} className="space-y-4">
            <label className="block text-sm">Name<input name="name" required autoComplete="name" className={`${field} mt-1`} /></label>
            <label className="block text-sm">Email<input name="email" type="email" required autoComplete="email" className={`${field} mt-1`} /></label>
            <label className="block text-sm">Message<textarea name="message" required rows={5} className={`${field} mt-1`} /></label>
            <input name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <button type="submit" disabled={status === 'sending'} className="rounded-full border border-fg/30 px-7 py-3 font-medium hover:border-accent hover:text-accent disabled:opacity-50">Send message</button>
            <p role="status" className="min-h-[1.5rem] font-mono text-xs text-muted">{msg}</p>
          </form>
        </GlowCard>
      </div>

      <footer className="mt-32 flex flex-wrap justify-between gap-2 border-t border-fg/10 pt-6 font-mono text-xs text-muted">
        <span>© {new Date().getFullYear()} {profile.name}</span><span>{profile.location}</span>
      </footer>

      <AnimatePresence>
        {toast && (
          <motion.div role="status" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-fg px-6 py-3 font-mono text-sm text-bg">
            Email copied to clipboard
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
