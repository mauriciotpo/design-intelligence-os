---
name: prd
description: Write, complete, review or intake (check a PO's PRD for readiness and gaps) a BCA PRD (product requirements document / feature spec) in the team's standard format, grounded in product context and the three benchmark bars. Use for "write a PRD", "spec this feature", "turn these notes into requirements", "review this PRD", "the PO sent a PRD", "o PO mandou o PRD", "tem informação suficiente?", "escreve um PRD", "documenta essa feature", "requisitos".
---

# PRD

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`. The format is [references/prd-template.md](references/prd-template.md). Always use it. Don't invent sections or drop them.

## Steps

1. **Gather inputs**: notes, a Slack thread, an existing doc, research. Read `PRODUCT.md`, the relevant journey in `context/product/journeys/`, `business-rules.md` and related `context/decisions/`.
2. **Ask before drafting** only for what you can't infer and that changes the doc: the problem, target users, market(s), and success metric. Ask at most 4 questions. If the user wants a draft anyway, proceed and mark the gaps.
3. **Draft** with the template (the team's one-page format, sections 01–08):
   - 01 states the problem with evidence. No evidence means `Hypothesis:`. Link the discovery synthesis and benchmarks.
   - 02 KPIs have a definition and a target, taken from the initiative's hypotheses when they exist. Unknown values become `GAP:`, never invented.
   - 04 names the flow points (Login → Search → Bid …) using the journey pages' names. Sections 05 and 06 are grouped by those same points.
   - 05 requirements are written as testable statements with P1/P2/P3. Cite business rules (BR-IDs) where they apply.
   - 06 edge cases: think through every category in the template guidance, and write down the relevant ones. That is where most PRDs fail.
   - 07 rollout phases follow the initiative's markets.
4. **Self-check** before handing over:
   - Are sections 01–08 present, in order, with the original numbering?
   - Is every P1 testable?
   - Is every number sourced or marked?
   - Is out of scope explicit?
   - Is each market difference reflected in 06 or 07?
   - Does every open question have an owner?
5. **Deliver** in the format the team uses: a Markdown file, or a doc if requested. Offer next steps: `design-decision` for open choices, then `figma-handoff` once designs exist.

## Intake: a PRD received from a PO (often incomplete)
1. Read whatever arrives (PDF, Monday item, doc, text) and map it onto the BCA template sections. Keep the PO's wording and tag the source of each part.
2. Score each section with [references/prd-readiness.md](references/prd-readiness.md): ✅, 🟡 or 🔴.
3. Ask the designer the questions in the 🔴/🟡/⚪ format, each with why it matters and a default. Offer a paste-ready message for the PO.
4. Fill the gaps the designer approves with **Design proposals**, tagged *(Design proposal: confirm with PO)* and listed under 08 Open questions. Never present a proposal as a PO decision.
5. Output the readiness table, the questions, and the normalised PRD in BCA format.

## Reviewing an existing PRD
Score it against the self-check, list missing or empty sections (01–08), and propose concrete text for the top 5 gaps. Don't rewrite the whole document unless asked.

End with the work report from `context/standards/work-report.md` when this skill was run end to end (skip it for small tweaks).
