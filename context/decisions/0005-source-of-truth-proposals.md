# 0005 — The master source of truth changes only through reviewed proposals

- **Date**: 2026-12-07
- **Status**: Accepted
- **Decider(s)**: Design lead (source-of-truth owner)
- **Feature / journey**: All. Master Figma file *DA vs. Source of truth*

## Context
The master Figma file (one page per quarter, every step labelled NEW or REMOVED with its sign-off date) is valuable but hard to keep current by hand. Every designer has their own AI, and the team wants each designer's agent to prepare the updates, while one person stays accountable for what enters and when.

The process facts behind it:
- Design tracks work in Monday. Azure DevOps belongs to developers and POs; design only links the Epic.
- Design review meetings happen before the sign-off.
- The sign-off is the director's final approval to develop.

## Options considered
1. Each designer edits the master file.
2. The owner updates everything manually.
3. Agents prepare proposals (a Figma branch of the master file plus a hub record and PR), and the owner reviews and merges.

## Decision
Option 3, using Figma branching (available on BCA's Organization plan). The `sot-update` skill runs after sign-off (ADD or UPDATE) and after release (GO LIVE). `sot-review` gives the owner a queue, checks each proposal, and on merge updates the journey maps, the initiatives and the timeline export. Without branching, proposals go to a `📥 SoT proposals – <quarter>` page, never the quarter page itself.

## Consequences
- One accountable gate. Every change is traceable to an initiative, a sign-off and a reviewer.
- The hub's journey maps stay in step with the master file, which is the base for the website timeline app ([0004](0004-website-timeline-separate-app.md)).
- Branch merges stay a human action in Figma, unless the owner asks the agent to do them.
