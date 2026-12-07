# 0003 — Organise the playbooks around dual-track agile

- **Date**: 2026-12-07
- **Status**: Accepted
- **Decider(s)**: Design lead
- **Feature / journey**: Team tooling

## Context
The team works in dual-track agile:
- **Discovery** covers research, competitors, studies, benchmarks and hypotheses with KPIs in a time-box, ending in a go/no-go.
- **Delivery** covers quality, consistency, the right flow, handover, design-system reuse and contribution docs.
- **Post-release** analysis feeds new ideas back into discovery.

## Options considered
1. Keep the linear moments (kickoff → check → ship → verify).
2. Map the playbooks to the two tracks and the loop, and give every opportunity a persistent home.

## Decision
Option 2:
- `kickoff` becomes `discovery`. New skills: `hypothesis`, `research-study`, `ds-contribution`. New playbook: `post-release`.
- Every opportunity lives in `initiatives/<id>/`, whose `brief.md` front matter (track, quarter, dates, flag, pages) is the board.
- **The playbooks are the default path, not a cage.** Designers can use any other skill (their own or the community's), as long as BCA standards still apply: SuperCharge, the three bars, the work report.

## Consequences
- Hypotheses have a fixed format, with the decision rule set before testing, so go/no-go decisions are comparable.
- Initiative briefs are also the data contract for the website timeline app ([0004](0004-website-timeline-separate-app.md)).
