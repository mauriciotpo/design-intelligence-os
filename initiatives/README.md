# Initiatives: the dual-track board

One folder per opportunity: `initiatives/<id>/`, where the id is a short lowercase slug such as `saved-search-alerts`. The `discovery`, `ship-to-dev`, `verify-and-release` and `post-release` playbooks create and update these folders. People can edit them too.

```
initiatives/<id>/
  brief.md          front matter = the initiative's state (see fields below) + short summary and log
  discovery/        research.md · benchmark.md · synthesis.md · hypotheses.md
  delivery/         README.md (PRD, handoff, prototype links) · design-system contributions used
  post-release.md   results against the hypotheses, learnings, new ideas
```

Start one by copying `_template/`, or ask: *"start discovery for <opportunity>"*.

## Tracks

`idea` → `discovery` → `delivery` → `released`, or `stopped` at any point (keep the learnings: stopped work is knowledge).

## Brief fields (front matter)

| Field | Meaning | Example |
|---|---|---|
| `id` | Same as the folder name | `saved-search-alerts` |
| `title` | Human name | `Saved-search alerts` |
| `track` | `idea`, `discovery`, `delivery`, `released` or `stopped` | `discovery` |
| `quarter` | Planned release quarter | `FY27-Q4` |
| `owner` | Designer, and PM if relevant | `Ana (design), João (PM)` |
| `journey` | The journey page it changes | `buyer-web-search` |
| `markets` | Comma-separated | `UK, DE` |
| `start` | Discovery start date | `2027-01-12` |
| `decision_date` | Earliest hypothesis decision date | `2027-02-20` |
| `signed_off` | Date the design sign-off was approved | `2027-03-02` |
| `release` | Planned (or actual, once released) release date | `2027-04-15` |
| `flag` | Feature-flag key, which must match the website timeline app and, if possible, the real flag | `buyer-web.saved-search-alerts` |
| `pages` | Site routes or areas affected | `/search, /account/alerts` |
| `figma` · `prd` · `handoff` · `prototype` | Links | |
| `monday` | The design team's Monday item, which is where status is tracked | |
| `epic` | Requirements link provided by the PO (Azure DevOps). Optional for design | |
| `sot` | Source-of-truth state: `proposed`, `merged` or empty | `merged` |

## Contract with the website timeline app (Vercel)

The quarter-by-quarter, end-to-end website view (feature flags, Gantt, time travel) is a **separate app**. See [decision 0004](../context/decisions/0004-website-timeline-separate-app.md). It reads this board through one file:

```
npm run feed   # writes dist/timeline-feed.json (initiatives, flags, SoT proposals, attention)
```

The feed is published automatically on every merge to main. See [timeline-feed.md](../context/standards/timeline-feed.md). Each initiative carries the brief fields above. The app turns `flag` + `release` (+ `track`) into "which flags are on at date X". Keep `flag`, `release` and `pages` current during delivery: `ship-to-dev` and `verify-and-release` do this.

## Board

| Initiative | Track | Quarter | Decision / release | Owner |
|---|---|---|---|---|
| – | – | – | – | – |
