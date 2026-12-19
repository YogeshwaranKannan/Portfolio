import { Fragment } from 'react'

/** Row-based flow diagram. Nodes get .d-node and arrows .d-arrow so the gallery can animate them. */
export default function ArchDiagram({ rows }: { rows: string[][] }) {
  return (
    <div className="space-y-3" role="img" aria-label={'Architecture: ' + rows.map((r) => r.join(' to ')).join('; ')}>
      {rows.map((row, i) => (
        <div key={i} aria-hidden className="flex flex-wrap items-center gap-2">
          {row.map((n, j) => (
            <Fragment key={n + j}>
              {j > 0 && (
                <svg className="d-arrow shrink-0 text-accent" width="34" height="10" viewBox="0 0 34 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M0 5H32M27 1l5 4-5 4" pathLength={1} strokeDasharray={1} />
                </svg>
              )}
              <span className="d-node rounded-lg border border-accent/40 bg-fg/5 px-3 py-2 font-mono text-xs">{n}</span>
            </Fragment>
          ))}
        </div>
      ))}
    </div>
  )
}
