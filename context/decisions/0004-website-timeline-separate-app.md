# 0004 — The end-to-end website timeline is a separate app, fed by the initiatives board

- **Date**: 2026-12-07
- **Status**: Proposed
- **Decider(s)**: Design lead
- **Feature / journey**: Buyer Web, all journeys

## Context
We want one place where anyone can see the whole website end to end. For each quarter it should show which features ship and what changes on the site, as a coded, clickable replica of the affected flows. Each feature sits behind a flag, and a Gantt-style timeline lets people scrub through time, so the page they are on renders as it will be at that date.

## Options considered
1. Build it inside design-intelligence-os.
2. A separate app that reads the initiatives board from this repository.

## Decision
Option 2.
- **Why separate**: it is running software, with a build, a deploy, code reviews and a different audience (PMs, engineering, leadership). Putting it here would bury the agent context under application code.
- **Why connected**: the initiative brief already holds what the app needs. `npm run initiatives` exports `dist/initiatives.json`, and the `flag` key is the shared ID.

Proposed shape of the app (to be confirmed before building):
- **Replica**: the Buyer Web flows rebuilt with SuperCharge components (or the released package, if available), one route per page. Each initiative's changes are wrapped in its flag.
- **Flags**: computed from the date. A flag is on when `release ≤ selected date` and its track is not `stopped`. Manual overrides allow what-if views. Use OpenFeature-style keys, so the real flags can replace them later.
- **Timeline**: a Gantt of the initiatives by quarter (discovery → delivery → release). A scrubber sets the date, and the URL holds the state (`?date=2027-05-01&flags=…`), so views are shareable.
- **Compare**: before/after for any page between two dates. Playwright screenshots per quarter feed reviews and `stakeholder-video`.
- **Snapshots**: a git tag at each quarter close freezes the "As-Is" for that quarter.

## Update 2026-12-07: the design source already behaves like a timeline
The Figma file *DA vs. Source of truth* has one page per quarter snapshot (Q1 21-07-2026, Q2 14-09-2026, Q3 11-10-2026, Q3 proposals), with NEW, REMOVED and sign-off labels per step. The app should use these pages as its design reference: each NEW or REMOVED label becomes a flagged change in the replica, and each quarter page becomes a snapshot date. The Q2 maps are in `context/product/journeys/buyer-web-q2-2026.md` and `buyer-app-q2-2026.md`.

## Update 2026-12-07: hosting and feed
Hosting is **Vercel**. The connection is the timeline feed (`context/standards/timeline-feed.md`), published as a GitHub release asset on every merge to main, plus a Vercel deploy hook. The feed's `attention` list is how the owner learns that a new feature needs to reach the source of truth.

## Consequences
- Delivery adds one step: keep `flag`, `release` and `pages` current in the brief, and implement the change in the replica.
- Open questions: the hosting and access model, whether the released SuperCharge web package can be used, and who maintains the replica code (design engineering or front-end).
