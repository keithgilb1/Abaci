import { useId, useState, type ReactNode } from 'react'

export interface DisclosureProps {
  /** The button text, e.g. "Methodology". */
  label: string
  /** What opens below the button. */
  children: ReactNode
  defaultOpen?: boolean
}

/** A ghost pill button that expands a card of supporting detail underneath it. */
export function Disclosure({ label, children, defaultOpen = false }: DisclosureProps) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  return (
    <div className="ab-disclosure">
      <button type="button" className="ab-btn" data-variant="ghost" data-size="sm" aria-expanded={open} aria-controls={id} onClick={() => setOpen(o => !o)}>
        {label} <span className="ab-disclosure-chevron" aria-hidden="true">{open ? '▴' : '▾'}</span>
      </button>
      <div id={id} className="ab-disclosure-panel ab-card" hidden={!open}>{children}</div>
    </div>
  )
}
