import type { ReactNode } from 'react'
import { Popout } from './Popout'

export interface InfoButtonProps {
  /** What the button explains, read by screen readers, e.g. "What the loan grades mean". */
  label: string
  /** The explanation shown in the pop-out. */
  children: ReactNode
}

/** A small round "i" that opens a short explanation in a pop-out card. */
export function InfoButton({ label, children }: InfoButtonProps) {
  return (
    <Popout label={label} align="start" trigger={<button type="button" className="ab-info" aria-label={label}>i</button>}>
      <div className="ab-info-body">
        <div className="ab-card-name">{label}</div>
        {children}
      </div>
    </Popout>
  )
}
