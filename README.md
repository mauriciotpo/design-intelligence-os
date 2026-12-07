# BCA Design Intelligence

The shared brain of the BCA design team. Open it in your AI tool and it already knows:

- **our product**: who buys, which journeys, the rules, the metrics ([PRODUCT.md](PRODUCT.md), [context/product/](context/product/README.md))
- **our design system**: SuperCharge tokens and components, read from Figma ([DESIGN.md](DESIGN.md))
- **what good looks like**: the quality bar (Apple, Uber), the pattern bar (Amazon, eBay, Zillow) and the competitive bar (AUTO1) ([context/benchmarks/](context/benchmarks/README.md))
- **how we do recurring work**, step by step, the same way every time: the [skills](#skills)

It works with Claude (Code, desktop and web via plugin), Codex, Cursor and Copilot, because it uses open formats: `AGENTS.md`, `DESIGN.md` and Agent Skills (`SKILL.md`).

## Start in 5 minutes

1. Clone this repository and open the folder in your AI tool.
2. Install the external toolkit once: `scripts/install-toolkit.sh core` (add `video` if you make videos). See [TOOLKIT.md](TOOLKIT.md).
3. Restart the session and ask in plain words, in English or Portuguese:
   - "Review this screen against our quality bar: <Figma link>"
   - "How do Amazon, eBay and AUTO1 handle total cost before bidding?"
   - "Help us decide between these two filter layouts"
   - "Write a PRD from these notes"
   - "Prepare the Figma handoff for collection requests"
   - "QA staging against the handoff"
   - "Make a 60-second video to sell the new checkout to leadership"

**Using it outside this folder.** In Claude Code, add it as a plugin: `/plugin marketplace add mauriciotpo/design-intelligence-os`, then `/plugin install bca-design-intelligence@bca-design`. Organisation admins can sync the marketplace for everyone. In plugin mode the skills and context travel together, but `AGENTS.md` is not auto-loaded, so name the skill when it matters ("use design-review"). In other tools, keep a clone and point the agent to it.

## Skills

| Skill | Use it to… |
|---|---|
| `product-context` | Ask how the product works, ingest documents dropped in [context/inbox/](context/inbox/README.md), find knowledge gaps |
| `benchmark` | Compare against Apple, Uber, Amazon, eBay, Zillow and AUTO1 with dated evidence |
| `design-decision` | Choose between options with the three bars and scorecard, then record the decision |
| `design-review` | Get a scored critique with prioritised, concrete fixes |
| `prd` | Write or review a PRD in the standard template |
| `figma-handoff` | Audit or build the standard handoff page in Figma |
| `design-qa` | Check a build against the handoff, looping until blockers are fixed |
| `stakeholder-video` | Produce a pitch or demo video following the BCA video standard |
| `release-learning` | Feed what shipped and what we learned back into this repository |

## Layout

```
AGENTS.md            entry point for every agent (CLAUDE.md imports it)
PRODUCT.md           one-page product summary
DESIGN.md            SuperCharge tokens + rules (Google DESIGN.md format)
TOOLKIT.md           curated external skills and connectors
context/             product, design, benchmarks, decisions, inbox
skills/              BCA skills (also linked from .claude/skills and .agents/skills)
releases/            one learning record per shipped release
evals/               test prompts that keep skills honest
scripts/             validate.mjs, install-toolkit.sh
.claude-plugin/      plugin + marketplace manifests
```

## Contributing

- Drop raw material in `context/inbox/` and ask the agent to *"use product-context to ingest the inbox"*.
- Change knowledge or skills through a pull request. `npm run validate` must pass (CI runs it). It also lists the open `GAP` lines, which form our knowledge to-do list.
- If a skill gives a bad result, add the case to [evals/](evals/README.md) and fix the skill in the same PR.
- The first version of this repository (a verification CLI) is preserved in Git history at commit `93b376b`. See [decision 0001](context/decisions/0001-restructure-design-intelligence.md).
