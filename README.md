# BCA Design Intelligence

The shared brain of the BCA design team. Open it in your AI tool and it already knows:

- **our product**: who buys, which journeys, the rules, the metrics ([PRODUCT.md](PRODUCT.md), [context/product/](context/product/README.md))
- **our design system**: SuperCharge tokens and components, read from Figma ([DESIGN.md](DESIGN.md))
- **what good looks like**: the quality bar (Apple, Uber), the pattern bar (Amazon, eBay, Zillow) and the competitive bar (AUTO1) ([context/benchmarks/](context/benchmarks/README.md))
- **how we do recurring work**, step by step, the same way every time: the [skills](#skills)

It works with Claude (Code, desktop and web via plugin), Codex, Cursor and Copilot, because it uses open formats: `AGENTS.md`, `DESIGN.md` and Agent Skills (`SKILL.md`).

## Start

Read the [team guide](TEAM-GUIDE.md). In short:
1. Run `bash scripts/setup.sh --with-toolkit` once. It installs the Claude Code plugin (skills, subagents, hooks) and the single-skill bundle for Codex and Cursor, and prints the zip to upload to the Claude app.
2. Restart your tool and describe the **moment** you're in: "starting the watchlist feature", "is this ready? <Figma>", "vou entregar pro dev", "subiu em staging". The `bca-design` router picks the playbook.
3. Read the work report at the end of each big step: skills used, what was done and why, and what needs you.

## Skills

**Router and playbooks** (dual-track agile; designers trigger them by describing the moment):

| Skill | Track · moment |
|---|---|
| `bca-design` | Entry point: recognises the track and moment and runs the right playbook or skill |
| `discovery` | Discovery: research, competitors, studies, hypotheses with KPIs and a time-box, go/no-go |
| `prd-to-design` | Delivery: a PRD arrives (often incomplete); check readiness, ask the right questions, generate first-draft screens with SuperCharge |
| `design-check` | Delivery: checking a design |
| `ship-to-dev` | Delivery: handing over, including design-system reuse and contributions |
| `verify-and-release` | Delivery: build on staging, then shipped |
| `post-release` | Post-release: results against the hypotheses, new ideas back into discovery |

**Single skills** (used by the playbooks, or directly):

| Skill | Use it to… |
|---|---|
| `product-context` | Ask how the product works, ingest documents dropped in [context/inbox/](context/inbox/README.md), find knowledge gaps |
| `benchmark` | Compare against Apple, Uber, Amazon, eBay, Zillow and AUTO1 with dated evidence |
| `research-study` | Plan, run and synthesise desk, data, competitor, interview and usability studies |
| `hypothesis` | Write and review time-boxed hypotheses with KPIs and decision rules |
| `ds-contribution` | Audit SuperCharge reuse and document new components for the DS team |
| `design-decision` | Choose between options with the three bars and scorecard, then record the decision |
| `design-review` | Get a scored critique with prioritised, concrete fixes |
| `prd` | Write or review a PRD in the standard template |
| `figma-handoff` | Audit or build the standard handover file in Figma (Overview phases, Prototype, Components & Specs, Documentation & QA, Cover) |
| `sot-update` | Propose a change to the master Figma source of truth (branch plus PR) |
| `sot-review` | Owner: review the queue, then merge, update the journey maps and refresh the timeline export |
| `design-sign-off` | Write the sign-off post (context, goals, KPIs, before/after, flow, links) and track the approval |
| `design-qa` | Check a build against the handoff, looping until blockers are fixed |
| `stakeholder-video` | Make any video (feature, concept, update, explainer, loop), directed by Cinetic and checked against the BCA video standard |
| `release-learning` | Feed what shipped and what we learned back into this repository |

## Layout

```
AGENTS.md            entry point for every agent (CLAUDE.md imports it)
PRODUCT.md           one-page product summary
DESIGN.md            SuperCharge tokens + rules (Google DESIGN.md format)
TOOLKIT.md           curated external skills and connectors
context/             product, design, benchmarks, decisions, standards, inbox
source-of-truth/     queue of proposals to the master Figma source of truth
initiatives/         one folder per opportunity: brief (track, quarter, flag), discovery, delivery
skills/              router, playbooks and BCA skills (also linked from .claude/skills and .agents/skills)
agents/              subagents for parallel checks (Claude Code)
hooks/               SessionStart + prompt hooks that load the router automatically
TEAM-GUIDE.md        how designers set up and use it
releases/            one learning record per shipped release
evals/               test prompts that keep skills honest
site/                Workflow Explorer (static, deployed on Vercel with Root Directory = site)
scripts/             setup.sh, build-bundle.mjs, validate.mjs, install-toolkit.sh
.claude-plugin/      plugin + marketplace manifests
```

## Workflow Explorer

`site/` is the interactive map of the dual-track workflow. Edit `site/assets/workflow.js` when a playbook changes, then run `npm run site` to regenerate `site/workflow.md`. A test fails if the two drift apart.

## Contributing

- Drop raw material in `context/inbox/` and ask the agent to *"use product-context to ingest the inbox"*.
- Change knowledge or skills through a pull request. `npm run validate` must pass (CI runs it). It also lists the open `GAP` lines, which form our knowledge to-do list.
- If a skill gives a bad result, add the case to [evals/](evals/README.md) and fix the skill in the same PR.
- The first version of this repository (a verification CLI) is preserved in Git history at commit `93b376b`. See [decision 0001](context/decisions/0001-restructure-design-intelligence.md).
