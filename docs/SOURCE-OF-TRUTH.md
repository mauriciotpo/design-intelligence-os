# Versioned product source of truth

The private hub will contain the product site, the end-to-end journey definitions, and the versions shown by the site. The designer playbook is a separate guide to the team's process. The product site is the reference for screens, task paths, recovery, business rules and ownership.

## What readers choose

- **Fiscal quarter** shows the full journey at the selected FY and quarter. The default opens the latest verified As-Is view. Future quarters show planned status and the source revision. Calendar dates follow the product owner's fiscal calendar.
- **Feature** defaults to **All features**. Selecting a feature highlights its steps in the quarter's full journey. Options come from that snapshot. If changing quarters makes the selected feature unavailable, return to **All features** and announce the change. Never mix steps from different snapshots.
- Make the two controls persistent as readers scroll, with visible labels and keyboard support. Store the quarter, feature and immutable snapshot ID in shareable links. A person reopening an old link should see the exact snapshot it points to, even after the quarter's current view has changed.

## What maintainers update

Keep a catalogue pointing at immutable snapshots. A snapshot identifies the product, market, fiscal quarter, its parent, an As-Is or planned status, feature membership, journeys and evidence. Planning can run several quarters ahead. The quarter label describes intended scope. Shipped status requires verified release evidence and owner sign-off.

If work slips from Q3 to Q4, add new snapshots and update the reviewed catalogue pointers. The PR check rejects edits or deletions of existing snapshot JSON files in the scoped source-of-truth directories. Only a merged PR changes the shared view. At release, link the exact snapshot from the handoff, update reusable product and design guidance, and update the verified As-Is pointer only after release verification. Include the relevant site and journey changes in the hub PR.

## What runs today

The local leadership fixture uses a separate product-wide resolver in `src/leadership.mjs`. Its Verified label describes a synthetic baseline, not a released Buyer Web build. The original CLI below remains compatible. Real market coverage, authoritative releases and hosted previews require independent evidence.

`npm run --silent truth -- FY27-Q3` loads the full synthetic journey.

`npm run --silent truth -- FY27-Q4 collection-window fy27-q4-v1` loads the pinned Q4 plan, retains the full path and highlights the selected feature. Trying `collection-window` in Q3 is rejected.

The [local example](../source-of-truth/example/catalog.json) has one synthetic end-to-end journey. Its status labels and quarters illustrate the model. The complete Buyer Web site, screen content, floating controls and authorized preview are pending. The existing Figma inventory is useful for mapping candidate journeys but does not establish released behaviour. To build the first real slice, obtain read access to a complete approved As-Is journey and its fiscal-quarter plan, then verify every normal and boundary path against those references.
