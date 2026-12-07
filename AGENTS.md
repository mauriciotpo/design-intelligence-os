# BCA Design Intelligence

This repository is the BCA design team's shared brain: what we build, how our design system works, what "good" looks like, and the step-by-step way we do recurring work. Every agent session (Claude, Codex, Cursor, Copilot) starts here.

## Before any design or product task

1. Read [PRODUCT.md](PRODUCT.md) and [DESIGN.md](DESIGN.md). They are short on purpose.
2. Find the skill for the task in the table below and **use it**. Skills hold the procedure, templates and checklists. Do not improvise a format that a skill already defines.
3. Pull deeper context only when the task needs it: [context/](context/README.md).
4. If the knowledge you need is missing, say so, make a reasonable assumption, label it, and propose an update with the `product-context` skill at the end.

## Which skill for which task

| When the designer wants to… | Use this BCA skill | It may call these external skills (see [TOOLKIT.md](TOOLKIT.md)) |
|---|---|---|
| Understand the product, add docs, "learn about X", update what we know | `product-context` | – |
| See how Apple, Uber, Amazon, eBay, Zillow or AUTO1 solve something, or capture references | `benchmark` | Playwright CLI, Mobbin MCP |
| Choose between options, settle a debate, "which is better", record a decision | `design-decision` | – |
| Critique a screen, flow, prototype or Figma frame against our quality bar | `design-review` | Impeccable `critique`/`audit`, Jakub `better-interface`, Emil `apple-design` |
| Write or improve a PRD / feature spec | `prd` | – |
| Prepare a design handover in Figma for engineering | `figma-handoff` | Figma plugin skills (`figma-use`, `figma-code-connect`) |
| Check a built UI or prototype against the design before release | `design-qa` | Playwright CLI, Jakub `better-accessibility`, Impeccable `polish` |
| Make a promo, pitch or demo video for stakeholders | `stakeholder-video` | HyperFrames, GSAP |
| Close a release and feed what we learned back into this repo | `release-learning` | – |

External skills are **allowed and encouraged** when installed. If one is missing, the BCA skill tells you the fallback. Never block work because a tool is absent; say which tool was missing.

## Golden rules

- **Use SuperCharge first.** Reuse components, variants and semantic tokens from [DESIGN.md](DESIGN.md) before inventing anything. If something is missing, flag it as a DS gap. Do not quietly hand-roll it.
- **Judge against three bars**, as defined in [context/benchmarks/](context/benchmarks/README.md): the quality bar (Apple, Uber), the pattern bar (Amazon, eBay, Zillow) and the competitive bar (AUTO1).
- **Separate facts from guesses.** Mark anything not backed by data, research or an owner decision as *Assumption* or *Hypothesis*.
- **Decisions are written down.** Any choice that someone may question later becomes a record in [context/decisions/](context/decisions/README.md).
- **Write for busy people.** Lead with the answer, keep artefacts skimmable, and use English for anything shared (Portuguese is fine in chat).

## Keep this repository healthy

- Change knowledge through pull requests. Run `npm run validate` before opening one.
- When a skill gives a bad result, fix the skill, add the case to [evals/](evals/README.md), and mention it in the PR.
