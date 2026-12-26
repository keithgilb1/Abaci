import { InfoButton } from './ui'

/** The "i" next to any chart that shows loan grades. */
export function GradeInfo() {
  return (
    <InfoButton label="What the loan grades mean">
      <p>Lending Club gave every loan a grade from A to G when it was made. A went to the strongest borrowers at the lowest interest rate. G went to the weakest borrowers at the highest rate.</p>
      <p>The grade came from the borrower's credit score and history, how much debt they already carried, and the loan's size and length.</p>
      <p>Each letter is split into five steps (A1 to A5). This app groups them by letter.</p>
    </InfoButton>
  )
}
