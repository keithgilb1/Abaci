import type { ReactNode } from 'react'
import { Popover } from 'radix-ui'

export interface PopoutProps {
  /** The thing you click to open the box, usually a Button. */
  trigger: ReactNode
  /** What goes inside the box. */
  children: ReactNode
  /** Accessible name for the box, read by screen readers. */
  label: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** Which side of the trigger the box opens on. */
  side?: 'top' | 'right' | 'bottom' | 'left'
  align?: 'start' | 'center' | 'end'
}

/** A white card that pops out from its trigger on click and closes on Escape or a click outside. */
export function Popout({ trigger, children, label, open, onOpenChange, side = 'bottom', align = 'start' }: PopoutProps) {
  return (
    <Popover.Root open={open} onOpenChange={onOpenChange}>
      <Popover.Trigger asChild>{trigger}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content className="ab-popout" aria-label={label} side={side} align={align} sideOffset={10} collisionPadding={16}>
          {children}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}
