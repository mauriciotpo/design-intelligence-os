---
name: hypothesis
description: Write or evaluate time-boxed product/design hypotheses with KPIs, baselines, targets, test method and a decision rule (persevere, pivot, stop). Use for "write hypotheses", "what's our hypothesis", "how will we measure this", "it's decision time", "did the test work", "hipótese", "KPI", "chegou o prazo", "validar ou matar".
---

# Hypothesis

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

Hypotheses live in `initiatives/<id>/discovery/hypotheses.md`. Use this format exactly. It is what makes decisions comparable across the team.

```markdown
## H<n>: <short name>
- **We believe** <change> **for** <user segment> **will** <outcome>,
- **because** <insight + evidence link>.
- **KPI**: <name> — definition: <formula>, source: <dashboard/event/study>
- **Baseline**: <value, date, source> (or `GAP:` and how we'll get it)
- **Target**: <value> · **Minimum signal**: <value below which we stop>
- **Time-box**: <start> → <decision date>
- **Test**: <method, sample, what we build>, cost: S / M / L
- **Decision rule**: persevere if ≥ target · pivot if between minimum and target · stop if < minimum
- **Status**: Draft | Testing | Persevere | Pivot | Stop — <date>
- **Result**: <observed value, evidence link> (filled at review)
```

## Create mode
1. Start from the insights in `discovery/synthesis.md`. A hypothesis without an insight is a guess, and it gets labelled as one.
2. Choose a KPI that **this change can move within the time-box**. Prefer leading indicators (task success, conversion of a step) over lagging ones (revenue) for short tests.
3. Never invent baselines. Get them from `PRODUCT.md`, a dashboard or data the user gives. Otherwise write `GAP:` and add "get baseline" as the first test step.
4. Set the minimum signal **before** testing, so the decision can't be argued afterwards.
5. Add each decision date to the initiative brief.

## Review mode
1. Collect the results with their sources. Compare them with the target and minimum signal, and apply the decision rule as written.
2. Note any confounders (seasonality, sample size, novelty effect) and how confident we are (High / Medium / Low).
3. Update the Status and Result fields, then hand over to `skills/design-decision` to record the go/no-go.

End with the work report in `context/standards/work-report.md` when this skill was run end to end (skip it for small tweaks).
