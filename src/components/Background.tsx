/** Animated gradient glow + grain. Transform/opacity only; static under reduced motion. */
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-1/4 top-0 h-[60vw] w-[60vw] rounded-full opacity-25 blur-[120px]"
        style={{ background: 'var(--violet)' }} />
      <div className="absolute -right-1/4 bottom-0 h-[45vw] w-[45vw] rounded-full opacity-15 blur-[120px]"
        style={{ background: 'var(--accent)' }} />
      <div className="grain" />
    </div>
  )
}
