# Scorecard

Used by `design-review` (to rate one design) and `design-decision` (to compare options). Score each dimension from 1 to 5 and cite the evidence behind every score. A score without a reason is not valid.

| Dimension | 1: Poor | 3: Competitive (AUTO1 parity) | 5: Quality bar (Apple/Uber) |
|---|---|---|---|
| **Clarity**: one focal point, clear hierarchy | Unclear what matters | Clear after a moment | Obvious in 3 seconds |
| **Effort**: steps, inputs and decisions to finish the job | Extra steps, re-entry of data | Typical for the category | Fewer steps than any reference, with smart defaults |
| **Certainty**: price, fees, timing and condition known before commitment | Surprises after commitment | Available but buried | Upfront and itemised |
| **Status and feedback**: the user always knows what is happening | Silent or ambiguous | Status shown, next step vague | Live status, ETA and next step |
| **Familiarity**: uses conventions buyers already know (pattern bar) | Invented interaction | Mostly conventional | Conventional where it helps, novel only where it clearly wins |
| **Craft**: visual polish, consistency with SuperCharge, details | Detached components, off-scale values | Consistent with the DS | Pixel-perfect, refined motion and typography |
| **Resilience**: states, errors, i18n, accessibility | Happy path only | Main states covered | Every state, keyboard, WCAG 2.2 AA, German at 360px |

**Reading the total (max 35):** below 21 is not ready. 21–27 is competitive. Above 28 meets our bar. Any single dimension scored 1 blocks release, whatever the total.
