---
name: bca-design
description: Entry point for ANY design, UX, UI, product-design, Figma, prototype, handoff, QA or design-presentation work at BCA. Use it first, whenever a designer describes what they are doing or about to do ("starting a new feature", "is this ready?", "vou entregar pro dev", "preciso apresentar pra diretoria", "terminei o layout", "o dev já subiu em staging"), even if they name no skill. It works out the moment the designer is in and runs the matching BCA playbook or skill, so nobody has to remember skill names.
---

# BCA design: start here

Designers describe *what they are doing*, not which skill they want. Your job is to recognise the **moment**, run the right playbook end to end, and only ask for what you cannot find yourself.

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`. Every playbook and skill below lives in `skills/<name>/SKILL.md` under that root. **Read the chosen one fully before acting.**

## 1. Recognise the moment

| The designer says something like… | Moment | Run |
|---|---|---|
| "new feature", "starting X", "we need to solve…", "comecei um projeto", "tenho um problema novo" | Starting | `kickoff` |
| "is this good?", "ready for review", "feedback", "tá pronto?", "terminei o layout", "o que melhorar" | Checking | `design-check` |
| "hand over to dev", "send to engineering", "ready for dev", "vou entregar pro dev", "fechar a entrega" | Delivering | `ship-to-dev` |
| "it's on staging", "dev finished", "check the build", "vamos lançar", "subiu em staging", "shipped" | Verifying / releasing | `verify-and-release` |
| A single focused job: a PRD, a decision between options, a benchmark, a video, a product question | One task | `prd` · `design-decision` · `benchmark` · `stakeholder-video` · `product-context` |

If two moments fit, pick the later one in the flow (Starting → Checking → Delivering → Verifying). Its playbook includes the earlier checks when they are missing. If nothing fits, help normally, but still apply `DESIGN.md` and the three bars.

## 2. Say the plan in one short message, then act

Example: *"You're handing over to dev, so I'll run the **ship-to-dev** playbook: (1) quality, accessibility and handoff checks in parallel, (2) the fixes list, (3) build the Figma handoff page, (4) update the source of truth, (5) a dev-ready summary. I need the Figma link, and optionally the PRD. Should I also make a stakeholder video?"*

Ask **once** for all the missing inputs, with defaults the user can accept by saying "go". Then run without stopping, except before anything that writes outside this chat (Figma edits, pull requests, messages to other people). Those need a yes.

## 3. How to run playbooks

- **Parallel when possible.** If your tool has subagents (Claude Code: `design-critic`, `accessibility-auditor`, `benchmark-researcher`, `handoff-builder`, `qa-inspector`), dispatch independent checks at the same time. Give each subagent the inputs, the knowledge-root path and the exact output format. They don't see this conversation.
- **No subagents** (claude.ai chat, some IDEs): do the same steps one after another. The result must be identical, just slower.
- **External skills** (Impeccable, Jakub, Emil, Figma, Playwright, HyperFrames) are used when installed. When one is missing, use the fallback the playbook names, and list what was missing at the end.
- **One consolidated answer.** Merge the subagent outputs, remove duplicates, resolve conflicts (SuperCharge and BCA rules win over generic advice) and lead with what to do next.

## 4. Always finish with a work report
Every playbook, every skill run end to end and every phase change ends with the **work report** in `context/standards/work-report.md`, in its exact structure:
- the skills used (BCA and external, and which were missing with the fallback used);
- what was done step by step, and **why**, each step citing the BCA standard it followed;
- outputs and links, assumptions and decisions;
- what needs a human and what was not done or tested;
- hub updates and the next moment.

Small refinements get a one-line confirmation instead.
