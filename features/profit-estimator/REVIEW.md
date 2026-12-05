# Design review: Profit Estimator

Review of the Figma reference `AF5B77RjJbFtEf9HY73Zkt` page `5049:2`, read 2026-12-05, in fidelity mode. The review is the author's own pass; it does not replace the independent UI and UX reviews the workflow requires.

## Method

`npm run --silent bca -- route design fidelity <intent>` planned these capabilities. None of the external candidates is installed or approved in this host, so each listed fallback ran instead.

| Intent | Planned capability | Executed method | Coverage |
|---|---|---|---|
| copy | `jakub.better-writing` (candidate) | Fallback: local checklist for labels, errors and comprehension | All visible copy and both explanation sets |
| accessibility | `jakub.better-accessibility` (candidate) | Fallback: local checklist plus Chrome keyboard checks | Names, focus, keyboard, announcements. No screen-reader or contrast tool run |
| layout | `jakub.better-layout` (candidate) | Fallback: Chrome bounds checks at 1440 and 375 | Card only, not the full VDP |
| design-system | `figma-mcp`, `supercharge-figma`, `supercharge-storybook` | Figma connector read-only, plus `bca components` | Five components |
| visual-review | `impeccable` (candidate) | Fallback: `DESIGN.md` checklist; independent UI review still required | Desktop and mobile states |

## Findings

Severity: **High** blocks a correct build, **Medium** risks user error or rework, **Low** is polish.

| # | Severity | Finding | Where | Disposition |
|---|---|---|---|---|
| 1 | High | With own transport the profit still reads "€3.5k ~ €5.5k". The page note and the formula give €3.8k ~ €5.8k. | 3b desktop and mobile, VDP "transport off" frames | Fixed in Figma; the prototype computes it |
| 2 | High | The entered maximum (€60,000) does not affect any number. Results start from the current bid incl. VAT (€14.900), as the explanation tooltip states. Either the question is wrong or a rule is missing, for example warning when the total exceeds the maximum. | Step 1 → 2 | Owner decision. The prototype requires the field and keeps the Figma behaviour |
| 3 | High | VAT is €3.250 on €11.650 (27.9%). It matches no single rate; cross-border B2B sales usually reverse-charge. | Breakdown | Owner decision. Fixture values kept and marked synthetic |
| 4 | High | No source for the resale estimate is shown to the buyer, and it drives the main output. | Results | Owner and legal decision. Suggest a source line under the profit |
| 5 | Medium | Three number formats: €60,000 and €11,650.00 (comma thousands), €16.470 (dot thousands), €3.5k (dot decimal). The VDP uses €14.900. | Whole card | Owner decision. Formatters are separate in `estimate.mjs`, so one change unifies them |
| 6 | Medium | Two explanation sets: the VDP tooltips use a generic sentence; the *Explanation* variants list the actual amounts and change with transport. | `5068:30871`, `5068:30889` vs `5057:128`–`5057:146` | Prototype uses the VDP tooltip copy. Owner to pick one |
| 7 | Medium | Missing states: empty or invalid maximum, maximum below the current bid, loading, service error, no resale estimate, loss, country without BCA transport, own transport empty. | All | Proposed states added in Figma for review; prototype covers empty, invalid and own-transport error |
| 8 | Medium | The component sheet's "off" toggle reads "On. This estimate uses BCA transport." | `5049:116` | Fixed in Figma to the flow copy |
| 9 | Medium | Storage copy differs: "Storage time fee for the 5-day pickup window is not included." vs "Storage fees for the 5-day pickup window are excluded." | Component sheet vs flow | Fixed in Figma to the flow copy |
| 10 | Medium | Tooltip is design-only in SuperCharge, and info icons are icon-only. The prototype gives them names ("About estimated total cost") and opens them on focus. | Results | Contribution proposal for Tooltip; names to confirm |
| 11 | Low | At 375 px the profit range does not fit its tile at the desktop size. The prototype reduces it to 19 px below 400 px. | Mobile results | Deviation from reference, recorded here |
| 12 | Low | "Customise your profit estimator" reads as a link but toggles a panel. The prototype makes it a disclosure button with `aria-expanded`. | Results | Behaviour only, visual unchanged |
| 13 | Low | "(example)" on government fees and BCA transport is useful for the prototype but should not ship. | Breakdown | Remove when rules are real |
| 14 | Low | After *See potential profit* the form disappears. There is no way to change the maximum. | Results | Proposed "Edit maximum" in the Figma proposals section |

## Prototype evidence

`node features/profit-estimator/prototype/check.mjs <folder>` on Chrome 158 linux/x64: 23 of 23 checks passed at 1440×1000 and 23 of 23 at 375×812. Covered: labels and descriptions, keyboard focus rings, empty and invalid maximum, results values, announcement, focus moving to the card heading, both tooltips on focus and Escape, disclosure state, breakdown rows, own-transport recalculation and error, and no horizontal overflow or tile overflow. Screenshots per state are written to the output folder.

`node --test test/profit-estimator.test.mjs`: 7 of 7 passed.

Not covered: screen readers, colour contrast measurement, zoom to 200%, right-to-left and translated copy, real data, Safari and Firefox, pixel comparison with Figma.

## Next owner actions

1. Confirm findings 2–6 and name the decision owner and KPI.
2. Accept or reject the proposed states in Figma.
3. Run independent UI and UX reviews on the prototype build and record their IDs in the checkpoint.
