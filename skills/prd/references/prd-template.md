# PRD template (v1)

> GAP: Replace or align this with BCA's current PRD template once it is in `context/inbox/`. Keep the section order stable so agents and people find things in the same place.

```markdown
# <Feature name>
| Owner (PM) | Designer | Eng lead | Status | Markets | Last updated |
|---|---|---|---|---|---|
| | | | Draft / In review / Approved | | |

## 1. Summary
Three sentences: problem, solution, expected impact.

## 2. Problem & evidence
- Who has the problem, how often, and what it costs them.
- Evidence: research, data, support tickets (links). Otherwise, `Hypothesis:`.

## 3. Users & jobs
Segment(s) and job-to-be-done: "When…, I want to…, so I can…".

## 4. Goals, non-goals & success metrics
| KPI | Definition | Baseline | Target | Owner | Window |
|---|---|---|---|---|---|
Non-goals: …

## 5. Benchmarks (three bars)
| Bar | Reference | Takeaway |
|---|---|---|
| Pattern | Amazon / eBay / Zillow | |
| Competitive | AUTO1 | Behind / Parity / Ahead |
| Quality | Apple / Uber | |

## 6. Solution overview
Flow summary and links to Figma. The main decisions, with links to `context/decisions/`.

## 7. Requirements
| ID | User story | Acceptance criteria (Given/When/Then) | Business rules | Priority |
|---|---|---|---|---|
| R1 | As a … I want … so that … | | BR-… | Must |

## 8. States & edge cases
| Situation | Expected behaviour | Copy |
|---|---|---|
| Loading | | |
| Empty | | |
| Error (network / validation / server) | | |
| Partial data | | |
| Permissions / account limits | | |
| Concurrency (outbid, sold, expired) | | |
| Long copy / German at 360px | | |

## 9. Markets & localisation
Differences per market: rules, legal copy, currency, taxes.

## 10. Analytics
Events, properties, and which KPI each one feeds.

## 11. Dependencies, risks & rollout
Flags, phasing, migration, support enablement.

## 12. Open questions
| Question | Owner | Due |
|---|---|---|
```
