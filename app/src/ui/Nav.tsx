import type { ReactNode } from 'react'

export interface NavItem { id: string; label: string; href: string }

export interface NavProps {
  /** Text brand inside the pill. Leave it out when a logo is shown. */
  brand?: string
  /** The logo, pinned to the top-left corner beside the pill on every page. */
  logo?: ReactNode
  items: NavItem[]
  /** The id of the current page. Its link gets Electric Blue and `aria-current="page"`. */
  activeId: string
  /** Accessible name for the navigation landmark. */
  label?: string
}

/** Sticky nav pill: 24px radius on Fog, Navy links, the active link in Electric Blue. */
export function Nav({ brand, logo, items, activeId, label = 'Sections' }: NavProps) {
  return (
    <div className="ab-nav-wrap">
      {logo && <div className="ab-nav-logo">{logo}</div>}
      <nav className="ab-nav" aria-label={label}>
        {brand && <span className="ab-nav-brand">{brand}</span>}
        {items.map(t => (
          <a key={t.id} href={t.href} className="ab-nav-link" aria-current={t.id === activeId ? 'page' : undefined}>{t.label}</a>
        ))}
      </nav>
    </div>
  )
}
