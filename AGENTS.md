# BCA Design Intelligence

This repository is the BCA design team's shared brain: what we build, how our design system works, what "good" looks like, and the step-by-step way we do recurring work. Every agent session (Claude, Codex, Cursor, Copilot) starts here.

## Before any design or product task

1. Read [PRODUCT.md](PRODUCT.md) and [DESIGN.md](DESIGN.md). They are short on purpose.
2. Use the `bca-design` skill to find the moment and its playbook, or the single skill for the task (tables below), and **use it**. Skills hold the procedure, templates and checklists. Do not improvise a format that a skill already defines.
3. Pull deeper context only when the task needs it: [context/](context/README.md).
4. If the knowledge you need is missing, say so, make a reasonable assumption, label it, and propose an update with the `product-context` skill at the end.

## Dual-track agile: designers describe moments, you pick the playbook

BCA works in two parallel tracks, plus a loop back:
- **Discovery** innovates and decides: research, competitors, studies, benchmarks, then hypotheses with KPIs and a time-box, ending in a go/no-go.
- **Delivery** ships with quality: consistency, the right flow, handover, design-system reuse and contributions.
- **Post-release** analysis measures results and turns them into new discovery ideas.

Designers should not have to know skill names. Start every design request with the `bca-design` skill: it recognises the track and moment and runs the right playbook. All work for one opportunity lives in [initiatives/](initiatives/README.md).

| Track · moment | Playbook | It orchestrates |
|---|---|---|
| Discovery ("research this", "comecei um projeto", "hipótese") | `discovery` | `product-context`, `benchmark` ×3 in parallel, `research-study`, `hypothesis`, `design-decision`, then `prd` on persevere |
| Delivery · starting from a PRD ("o PO mandou o PRD") | `prd-to-design` | `prd` intake (readiness and questions back to the designer), journey and pattern context, FLOW draft, first-draft screens in Figma with SuperCharge in the handover structure, light `design-check` |
| Delivery · checking ("tá pronto?") | `design-check` | `design-review`, accessibility, `benchmark`, `design-decision` |
| Delivery · handing over ("vou entregar pro dev") | `ship-to-dev` | the checks above, `ds-contribution`, `design-sign-off`, `figma-handoff`, prototype check, initiative and source-of-truth update, optional `stakeholder-video`, dev summary |
| Delivery · build ("subiu em staging", "lançou") | `verify-and-release` | `design-qa` loop, accessibility, initiative marked released |
| Post-release ("resultados da release") | `post-release` | KPI analysis against the hypotheses, `release-learning`, new ideas into discovery |

Single jobs go straight to their skill:

| When the designer wants to… | BCA skill | External skills it may call (see [TOOLKIT.md](TOOLKIT.md)) |
|---|---|---|
| Understand the product, ingest docs, update what we know | `product-context` | – |
| Compare with Apple, Uber, Amazon, eBay, Zillow, AUTO1 | `benchmark` | Playwright CLI, Mobbin MCP |
| Plan, run or synthesise a study (desk, data, competitor, interviews, usability) | `research-study` | Anthropic design plugin `user-research`, `research-synthesis` |
| Write or review hypotheses with KPIs and a time-box | `hypothesis` | – |
| Check design-system reuse, document a new component | `ds-contribution` | Figma MCP `search_design_system`, `figma-use` |
| Choose between options, record a decision | `design-decision` | – |
| Critique a screen or flow | `design-review` | Impeccable `critique`/`audit`, Jakub `better-interface`, Emil `apple-design` |
| Write or review a PRD | `prd` | – |
| Write the design sign-off post, track approval | `design-sign-off` | Figma `get_screenshot` for before/after |
| Propose a change to the master source of truth (Figma branch plus PR) | `sot-update` | Figma `create_branch`, `figma-use` |
| Review and merge source-of-truth proposals (owner only) | `sot-review` | – |
| Audit or build the Figma handoff | `figma-handoff` | Figma plugin (`figma-use`, `figma-code-connect`) |
| QA a build against the design | `design-qa` | Playwright CLI, Jakub `better-accessibility`, Impeccable `polish` |
| Make any video (feature, concept, update, explainer, loop) | `stakeholder-video` | Cinetic (`cinetic-studio`, `cinetic`), HyperFrames |
| Close a release, feed learnings back | `release-learning` | – |

Subagents (Claude Code): `design-critic`, `accessibility-auditor`, `benchmark-researcher`, `handoff-builder` and `qa-inspector` run independent checks in parallel. Without subagents, run the same steps in sequence.

External skills are **allowed and encouraged**. Designers don't install tools: **you do**. When a skill needs external tools, follow [the tool-setup standard](context/standards/tool-setup.md): check with `scripts/doctor.sh`, explain in plain words, ask once, install, and use them in the same session. If something can't be installed, use the fallback and say so. Never block work because a tool is absent.

## Golden rules

- **Use SuperCharge first.** Reuse components, variants and semantic tokens from [DESIGN.md](DESIGN.md) before inventing anything. If something is missing, flag it as a DS gap. Do not quietly hand-roll it.
- **Judge against three bars**, as defined in [context/benchmarks/](context/benchmarks/README.md): the quality bar (Apple, Uber), the pattern bar (Amazon, eBay, Zillow) and the competitive bar (AUTO1).
- **Separate facts from guesses.** Mark anything not backed by data, research or an owner decision as *Assumption* or *Hypothesis*.
- **Design in the handover structure from day one.** Whenever you design with a designer, put the screens in the handover Overview layout (phase band, FLOW, LOGGED IN / EDGE CASES / ERROR / LOADING-EMPTY, desktop and mobile), so the same file becomes the handover, the sign-off links to it, and `sot-update` can take it to the source of truth without rework. Rules for building in Figma: [context/standards/figma-build.md](context/standards/figma-build.md).
- **The master source of truth changes only through proposals.** Never edit the master Figma file directly. Use `sot-update`, and the owner merges with `sot-review` ([standard](context/standards/source-of-truth.md)).
- **Decisions are written down.** Any choice that someone may question later becomes a record in [context/decisions/](context/decisions/README.md).
- **Always report major work.** Every playbook, skill run end to end, or phase change ends with the [work report](context/standards/work-report.md): skills used, what was done and why (citing the standard), outputs, assumptions, what needs a human, and the next moment. Small tweaks get one line.
- **Write for busy people.** Lead with the answer, keep artefacts skimmable, and use English for anything shared (Portuguese is fine in chat).

## Keep this repository healthy

- Change knowledge through pull requests. Run `npm run validate` before opening one.
- When a skill gives a bad result, fix the skill, add the case to [evals/](evals/README.md), and mention it in the PR.
