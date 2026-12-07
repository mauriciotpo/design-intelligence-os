---
name: prd
description: Write, complete or review a BCA PRD (product requirements document / feature spec) in the team's standard format, grounded in product context and the three benchmark bars. Use for "write a PRD", "spec this feature", "turn these notes into requirements", "review this PRD", "escreve um PRD", "documenta essa feature", "requisitos".
---

# PRD

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`. The format is [references/prd-template.md](references/prd-template.md). Always use it. Don't invent sections or drop them.

## Steps

1. **Gather inputs**: notes, a Slack thread, an existing doc, research. Read `PRODUCT.md`, the relevant journey in `context/product/journeys/`, `business-rules.md` and related `context/decisions/`.
2. **Ask before drafting** only for what you can't infer and that changes the doc: the problem, target users, market(s), and success metric. Ask at most 4 questions. If the user wants a draft anyway, proceed and mark the gaps.
3. **Draft** with the template:
   - The problem comes with evidence. No evidence means `Hypothesis:`.
   - KPIs come with definition, baseline, target, owner and window. Unknown values become `GAP:`, never invented.
   - Requirements are user stories with acceptance criteria (Given/When/Then) and the business rules they depend on (BR-IDs).
   - Fill the **Benchmarks** section with the three bars, using the `benchmark` skill if needed.
   - Fill the **States & edge cases** table completely. That is where most PRDs fail.
4. **Self-check** before handing over:
   - Is every requirement testable?
   - Is every number sourced or marked?
   - Are non-goals explicit?
   - Is each market difference stated?
   - Are open questions assigned an owner?
5. **Deliver** in the format the team uses: a Markdown file, or a doc if requested. Offer next steps: `design-decision` for open choices, then `figma-handoff` once designs exist.

## Reviewing an existing PRD
Score it against the self-check, list missing sections from the template, and propose concrete text for the top 5 gaps. Don't rewrite the whole document unless asked.

End with the work report from `context/standards/work-report.md` when this skill was run end to end (skip it for small tweaks).
