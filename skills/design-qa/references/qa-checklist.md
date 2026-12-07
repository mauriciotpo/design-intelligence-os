# Design QA checklist

## Visual match
- [ ] Layout, spacing and alignment match Figma at 1440 / 768 / 360 (same content, state and viewport).
- [ ] Typography uses SuperCharge styles (Roboto, correct size, weight and line-height).
- [ ] Colours are semantic tokens. No raw hex in code where a token exists.
- [ ] Radius and shadows match tokens (`radius-md` for buttons and inputs, `shadow-xs`).
- [ ] Icons are the right set, size and colour, and optically aligned.

## Components
- [ ] SuperCharge components are used (no re-implemented buttons, inputs or selects).
- [ ] Variants match: size, hierarchy, state.
- [ ] Only one primary button per view.

## States & behaviour
- [ ] Every state in the handoff matrix is reachable and correct: loading, empty, error, success, disabled, partial data.
- [ ] Errors keep user input and say what to do next.
- [ ] Concurrency cases: outbid, sold, expired, duplicate submission.
- [ ] No layout shift when data loads.

## Accessibility (WCAG 2.2 AA)
- [ ] Full keyboard path. The focus ring is visible (2px white plus 4px `#278AE3`). Focus returns sensibly after modals.
- [ ] Every control has an accessible name. Icon buttons are labelled.
- [ ] Contrast ≥ 4.5:1 for text and ≥ 3:1 for UI.
- [ ] Status changes are announced (live regions).
- [ ] Tap targets ≥ 44px on mobile. Reduced motion is respected.
- [ ] 200% zoom and reflow work at 320px.

## Content & localisation
- [ ] Copy matches the handoff copy table exactly.
- [ ] German at 360px: nothing clipped, overlapping or truncated without a tooltip.
- [ ] Dates, currency and numbers follow the market format.
