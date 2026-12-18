# 0009 — The virtual office is open plan, with team zones, role looks and stand-ins

- **Date**: 2026-12-18
- **Status**: Proposed
- **Decider(s)**: Design lead
- **Feature / journey**: How designers work with the AI (the virtual office, [0008](0008-one-named-ai-team.md))

## Context
[0008](0008-one-named-ai-team.md) gave every designer the same named team, and listed "ship the cast and rooms as a Pixel Agents pack" as a next step. The office was still Pixel Agents' default: two rooms, 14 seats for 16 people, and generic outfits that the setup hook reset at every session start. Subagents only appear while they work, so the office looked empty most of the time.

## Options considered
| Option | What it costs | Result |
|---|---|---|
| A. Leave the office empty until agents work | Nothing | Empty office; the team is hard to picture |
| B. Keep 15 real Claude Code sessions idle at the desks | 15 processes and cards; the real worker still appears beside the idle one | Two of each person when they work |
| C. Fake sessions (fake transcript files) | Pollutes the designer's past conversations | Fragile, misleading |
| D. Stand-ins: a desk piece that shows its person while the seat is free | One asset pack, no processes | Full office; the stand-in disappears when a real agent sits |

## Decision
Option D. Pixel Agents (1.7) lets a furniture pack change its picture by whether its seat is taken (the same rule that lights the PCs). Each person gets a desk that shows them sitting there while it is free and a plain PC once an agent takes the seat. The office is one open space with a zone per team from `team.json`: Product, Engineering, Design, Lead desk (Morgan and Vance), plus the Lounge, each marked by a rug in the team colour. Each person has a look that fits their role and keeps their team colour. Everything lives in [office/](../../office/README.md) and is installed by `scripts/office-cast.mjs`.

## Consequences
- The office is never empty, at no cost: nothing runs.
- Stand-ins don't move or type. They are furniture that looks like people.
- Any agent can sit at any desk in its room. When it does, that desk's stand-in disappears, even if the agent is someone else.
- A helper that Morgan brings in still appears beside Morgan with a "Subtask" label (Pixel Agents' behaviour), not at its own desk.
- Changing a look means saving it to `office/cast.json` and rebuilding the stand-ins (see [office/README.md](../../office/README.md)).
- The setup replaces a designer's office layout only if it is still the default or the BCA one, so nobody loses their own changes.
