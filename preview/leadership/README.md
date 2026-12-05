# Leadership preview

From the checkout, run `node preview/leadership/serve.mjs` and open
http://127.0.0.1:4173/preview/leadership/. Pass a port as the first argument
if needed. The server binds to loopback and only serves the preview assets
and the supplied `src/leadership.mjs` fixture module.

Select a fiscal quarter to open its default snapshot, or select an exact
revision under Snapshot. Use the feature rows to see milestone dates and
journey touchpoints. Previous/next follows the snapshot's route order;
the journey list and route links let readers navigate directly.

URLs carry `snapshot`, `route`, and, when selected, `feature`. Copy the
permalink or the address bar to reopen the same version and view. Opening
an unknown snapshot shows a recovery link instead of silently substituting
a newer revision. A quarter switch keeps the route and feature only if
they exist in the destination.

## Preview boundaries

The controls use native HTML. The local SuperCharge inventory and pinned
Storybook Button evidence were checked. The package and cross-source
mappings remain unverified, and this standalone fixture does not claim
SuperCharge parity. A reusable roadmap would need reviewed milestone and
date-range semantics, states, tokens and responsive behavior before
contribution to the design system.

Independent review briefs, pending host support:

- UI · Compare 1280, 768 and 390 CSS px. Check month and marker alignment,
  text wrapping, visible focus, and that only the roadmap scrolls sideways.
- UX · Select a feature, find a touchpoint, follow the guided journey, jump
  to another step and change quarters. Expect a stable route where
  available, explicit fallback otherwise, and a clear separation of
  snapshot status from milestone dates.
- QA · Test the final local checkout with the supplied model. Exercise
  both paths above, old permalinks after reload and back/forward, an
  unknown snapshot, keyboard use and a missing fixture.
