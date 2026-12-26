import type { ReactNode } from 'react'

export interface HeroProps {
  /** The question this page answers, as a small uppercase line. */
  eyebrow: string
  /** ONE poster headline that states the finding, e.g. "Grade E loans lost money." */
  title: ReactNode
  /** A supporting line set on its own row in a smaller size, e.g. "Grade F made the most." */
  titleSecond?: ReactNode
  /** One 18px Dusk sentence with the evidence. */
  sub?: ReactNode
  /** Something under the sentence, such as a Methodology button. */
  children?: ReactNode
}

/** Page hero. The only centered text in the system, and the page's only h1. */
export function Hero({ eyebrow, title, titleSecond, sub, children }: HeroProps) {
  return (
    <header className="ab-hero">
      <div className="ab-eyebrow">{eyebrow}</div>
      <h1>{title}{titleSecond && <span className="ab-hero-second">{titleSecond}</span>}</h1>
      {sub && <p>{sub}</p>}
      {children}
    </header>
  )
}
