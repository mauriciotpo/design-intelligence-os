# Checkpoint: Profit Estimator

Follow [the checkpoint procedure](../../docs/CHECKPOINT.md). Updated 2026-12-05.

## Feature and decision owner

- **Goal:** show trade buyers an all-in cost and a potential profit range on the VDP before they bid.
- **Audience and market:** logged-in professional buyers; example lot Germany → delivery Portugal.
- **Brief revision:** [BRIEF.md](BRIEF.md) at the commit that adds this file.
- **Mode:** fidelity.
- **Current stage:** design, with a synthetic prototype for review.
- **Decision owner:** pending.

## Accepted baseline

- **Last accepted commit:** none. Nothing is accepted yet.
- **Product snapshot:** none. The feature is not in a source-of-truth snapshot.
- **Figma:** `AF5B77RjJbFtEf9HY73Zkt`, page `5049:2`, read and edited 2026-12-05 (see below).
- **Storybook and package:** Input, Button, Toggle and Select unverified; Tooltip design-only. No package version.
- **Approved by and when:** pending.

## Decisions and learning

| Date | Decision | Rationale | Rejected alternatives | Evidence | Owner |
|---|---|---|---|---|---|
| 2026-12-05 | Scope v1 to the ESP web VDP, desktop and mobile web | Designer's answer at intake | App, search results | Session intake | Designer |
| 2026-12-05 | Fidelity mode; improvements go to a separate Figma section | Approved reference exists | Exploration | Session intake | Designer |
| 2026-12-05 | Use the Figma example values as a synthetic fixture | No rules source yet | Inventing rules | `prototype/fixture.json` | Designer |
| 2026-12-05 | Estimate starts from the current bid incl. VAT, not from the entered maximum | The explanation variant reads "Bid incl. VAT €14.900", which equals the VDP current bid | Deriving a bid from the maximum | `5057:128`, `5063:3228` | Pending confirmation |
| 2026-12-05 | Keep the reference's mixed number formats behind separate formatters | Fidelity; format is an owner decision | Unifying now | `prototype/estimate.mjs` | Pending decision |
| 2026-12-05 | Show the prototype as the full VDP, with Figma icons and a masked euro input (`€60.000`) | Mauricio Oliveira: handover and stakeholders need the page in context | Card-only prototype | `prototype/page.mjs`, [PROTOTYPES.md](../../docs/PROTOTYPES.md) | Accepted by designer |

## Last completed work

- **Build:** full VDP prototype in `prototype/` (Figma icons and images, Roboto, masked euro input); unit tests in `test/profit-estimator.test.mjs`.
- **Checks:**
  - `npm test`: 40 of 40 passed (10 for this feature).
  - `npm run profit -- <folder>`: 30 of 30 checks at 1440×1000 and 30 of 30 at 375×812 on Chrome 158 linux/x64, against the built page served over HTTP. Report and 18 screenshots in [evidence/](evidence/).
  - Run locally: `npm run prototypes:serve`, then `http://localhost:4173/profit-estimator/`. Deploy: `npx vercel deploy dist` after `npm run prototypes:build`.
  - Untested: screen readers, contrast measurement, 200% zoom, translations, Safari and Firefox, pixel comparison with Figma.
- **Figma edits (2026-12-05):**
  - Potential profit with own transport corrected to "€3.8k ~ €5.8k" in five states: flow desktop and mobile 3b, mobile prototype, VDP desktop and VDP mobile "transport off".
  - Component sheet "off" toggle copy changed to "Off. Enter your own transport cost." (`5053:158`).
  - Seven hidden storage notes aligned to "Storage fees for the 5-day pickup window are excluded."
  - New section "Proposed states — for review" (`5115:5295`): empty maximum error, service error, loading, loss, no resale estimate, edit maximum. Not approved.
- **Reviews:** author's design review in [REVIEW.md](REVIEW.md), 14 findings. No independent UI, UX or QA review yet.
- **Contribution proposals:** Tooltip, recorded with `bca propose` as `b844a38a-f6a8-4957-9969-f7b8530704c5` and rescoped in [tooltip-proposal.json](tooltip-proposal.json). Status pending.

## Resume point

- **First unfinished acceptance check:** owner confirms the business rules, number format and KPI (brief acceptance item 8).
- **Expected outcome:** confirmed rules replace the fixture values; findings 2–6 in the review are dispositioned.
- **Owner:** pending.
- **Blockers:** no decision owner, no PRD, no resale estimate source, SuperCharge `source-access` blocked.

## Context snapshot

- **Path:** not saved. Run `npm run --silent bca -- context > <private path>` when the brief is accepted.
