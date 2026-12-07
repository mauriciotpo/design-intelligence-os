# BCA Design Intelligence

This repository is the BCA design team's shared brain: what we build, how our design system works, what "good" looks like, and the step-by-step way we do recurring work. Every agent session (Claude, Codex, Cursor, Copilot) starts here.

## Before any design or product task

1. Read [PRODUCT.md](PRODUCT.md) and [DESIGN.md](DESIGN.md). They are short on purpose.
2. Use the `bca-design` skill to find the moment and its playbook, or the single skill for the task (tables below), and **use it**. Skills hold the procedure, templates and checklists. Do not improvise a format that a skill already defines.
3. Pull deeper context only when the task needs it: [context/](context/README.md).
4. If the knowledge you need is missing, say so, make a reasonable assumption, label it, and propose an update with the `product-context` skill at the end.

## Designers describe moments, you pick the playbook

Designers should not have to know skill names. Start every design request with the `bca-design` skill: it recognises the moment and runs the right playbook.

| Moment (what the designer says) | Playbook | It orchestrates |
|---|---|---|
| Starting a feature ("new feature", "comecei um projeto") | `kickoff` | `product-context`, `benchmark` ×3 in parallel, `prd`, decisions to make |
| Checking a design ("is this ready?", "tá pronto?") | `design-check` | `design-review`, accessibility, `benchmark`, `design-decision` |
| Delivering to dev ("vou entregar pro dev") | `ship-to-dev` | the checks above, `figma-handoff`, prototype check, source-of-truth update, optional `stakeholder-video`, dev summary |
| Build on staging / shipped ("subiu em staging", "lançou") | `verify-and-release` | `design-qa` loop, accessibility, `release-learning` |

Single jobs go straight to their skill:

| When the designer wants to… | BCA skill | External skills it may call (see [TOOLKIT.md](TOOLKIT.md)) |
|---|---|---|
| Understand the product, ingest docs, update what we know | `product-context` | – |
| Compare with Apple, Uber, Amazon, eBay, Zillow, AUTO1 | `benchmark` | Playwright CLI, Mobbin MCP |
| Choose between options, record a decision | `design-decision` | – |
| Critique a screen or flow | `design-review` | Impeccable `critique`/`audit`, Jakub `better-interface`, Emil `apple-design` |
| Write or review a PRD | `prd` | – |
| Audit or build the Figma handoff | `figma-handoff` | Figma plugin (`figma-use`, `figma-code-connect`) |
| QA a build against the design | `design-qa` | Playwright CLI, Jakub `better-accessibility`, Impeccable `polish` |
| Make a stakeholder video | `stakeholder-video` | HyperFrames, GSAP |
| Close a release, feed learnings back | `release-learning` | – |

Subagents (Claude Code): `design-critic`, `accessibility-auditor`, `benchmark-researcher`, `handoff-builder` and `qa-inspector` run independent checks in parallel. Without subagents, run the same steps in sequence.

External skills are **allowed and encouraged** when installed. If one is missing, use the fallback and say so. Never block work because a tool is absent.

## Golden rules

- **Use SuperCharge first.** Reuse components, variants and semantic tokens from [DESIGN.md](DESIGN.md) before inventing anything. If something is missing, flag it as a DS gap. Do not quietly hand-roll it.
- **Judge against three bars**, as defined in [context/benchmarks/](context/benchmarks/README.md): the quality bar (Apple, Uber), the pattern bar (Amazon, eBay, Zillow) and the competitive bar (AUTO1).
- **Separate facts from guesses.** Mark anything not backed by data, research or an owner decision as *Assumption* or *Hypothesis*.
- **Decisions are written down.** Any choice that someone may question later becomes a record in [context/decisions/](context/decisions/README.md).
- **Always report major work.** Every playbook, skill run end to end, or phase change ends with the [work report](context/standards/work-report.md): skills used, what was done and why (citing the standard), outputs, assumptions, what needs a human, and the next moment. Small tweaks get one line.
- **Write for busy people.** Lead with the answer, keep artefacts skimmable, and use English for anything shared (Portuguese is fine in chat).

## Keep this repository healthy

- Change knowledge through pull requests. Run `npm run validate` before opening one.
- When a skill gives a bad result, fix the skill, add the case to [evals/](evals/README.md), and mention it in the PR.
