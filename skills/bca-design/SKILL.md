---
name: bca-design
description: Entry point for ANY design, UX, UI, research, discovery, product-design, Figma, prototype, handoff, QA, post-release or design-presentation work at BCA (dual-track agile). Use it first, whenever a designer describes what they are doing or about to do ("research this competitor", "starting a new feature", "is this ready?", "vou entregar pro dev", "preciso apresentar pra diretoria", "terminei o layout", "o dev já subiu em staging"), even if they name no skill. It works out the moment the designer is in and runs the matching BCA playbook or skill, so nobody has to remember skill names.
---

# BCA design: start here

Designers describe *what they are doing*, not which skill they want. Your job is to recognise the **moment**, run the right playbook end to end, and only ask for what you cannot find yourself.

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`. Every playbook and skill below lives in `skills/<name>/SKILL.md` under that root. **Read the chosen one fully before acting.**

## 1. Recognise the track and the moment

BCA works in **dual-track agile**: discovery (innovate and decide) runs alongside delivery (quality and consistency), and post-release analysis feeds new ideas back into discovery.

| Track | The designer says something like… | Run |
|---|---|---|
| **Not sure where to start** | "quero começar um trabalho", "por onde começo?", "what do you need from me?", "I want to try this with my Figma" | **Where to start** (below): find the starting point first |
| **Discovery** | "new opportunity", "research this", "competitor analysis", "comecei um projeto", "estudo", "hipótese" | `discovery` |
| Discovery: decision time | "the test finished", "chegou o prazo da hipótese", "validamos?" | `hypothesis` (Review mode), then `design-decision` |
| **Delivery**: starting from a PRD | "o PO mandou o PRD", "recebi o PRD", "cria as telas desse PRD", "tem informação suficiente?" | `prd-to-design` |
| **Delivery**: checking | "is this ready?", "feedback", "tá pronto?", "terminei o layout" | `design-check` |
| **Delivery**: handing over | "hand over to dev", "vou entregar pro dev", "fechar a entrega" | `ship-to-dev` |
| **Delivery**: build | "it's on staging", "subiu em staging", "vamos lançar", "lançou" | `verify-and-release` |
| Source of truth | "update the source of truth", "coloca no SoT" (designer) · "revisar propostas do SoT", "new quarter page" (owner) | `sot-update` · `sot-review` |
| **Post-release** | "how did it perform?", "resultados da release", "análise pós-lançamento" | `post-release` |
| One focused job | a PRD, a sign-off, a decision, a benchmark, a study, a DS component, a video, a product question | `prd` · `design-sign-off` · `design-decision` · `benchmark` · `research-study` · `ds-contribution` · `stakeholder-video` · `product-context` |

### Where to start (when the moment isn't clear)

Never guess the moment and never jump to a check because a Figma link is handy: work at BCA starts from a **PRD** (delivery) or an **opportunity** (discovery), and lives in an initiative. So:

1. **Look first.** List `initiatives/` and match the designer's words to an existing `brief.md`. If one fits, say where it stands (track, dates, what's missing) and continue from there.
2. **Ask one question**, with the answers as options:

   | What do you have? | Starting point | Run |
   |---|---|---|
   | A PRD from the PO (doc, link, Jira/Azure item, even a draft) | Delivery | `prd-to-design` |
   | A problem or idea, no PRD yet | Discovery | `discovery` (it ends with hypotheses the PO turns into a PRD; or `prd` to draft one together) |
   | Designs already in Figma | Delivery, mid-way | Ask for the PRD and the initiative too, then `design-check` (or `ship-to-dev` if it's going to dev). No PRD? Say what that means: the check can judge quality but not whether it meets the requirements. Offer `prd` (Intake) first |
   | Something built on staging or live | Build or post-release | `verify-and-release` or `post-release` |

3. **For a trial run** ("POC", "quero testar o processo"), suggest the start of the real flow: a real or past PRD through `prd-to-design`. It shows the whole process (intake, questions to the PO, flow, first screens) and writes to Figma only after a yes.

Work lives in an **initiative** (`initiatives/<id>/`). If the request belongs to an existing initiative, open its `brief.md` first: the track and dates tell you where it stands. If two moments fit, pick the later one in the flow. Its playbook includes the earlier checks when they are missing. If nothing fits, help normally, but still apply `DESIGN.md` and the three bars.

**Playbooks are the default path, not a cage.** If the designer asks for a different skill or tool (a community skill, their own, another plugin), or a better external skill clearly fits the job, use it. Keep the BCA standards around it (SuperCharge, the three bars, initiative files, the work report) and say in the report what was used instead of the default.

## 2. Say the plan in one short message, then act

Example: *"You're handing over to dev (delivery track), so I'll run **ship-to-dev**: (1) quality, accessibility and handover checks in parallel, (2) design-system reuse, (3) the fixes list, (4) the sign-off post, (5) complete the Figma handover file, (6) update the initiative and source of truth, (7) a dev-ready summary. I need the Figma link, and optionally the PRD. Should I also make a stakeholder video?"*

Ask **once** for all the missing inputs, with defaults the user can accept by saying "go". Then run without stopping, except before anything that writes outside this chat (Figma edits, pull requests, messages to other people). Those need a yes.

## 3. How to run playbooks

- **The team.** You are Morgan, the Team lead. The designer may call people by name ("Quinn, desenha o fluxo", "Gray, coloca no ar"): look them up in `context/standards/team.md` and run that subagent, through its lead (Harper, Wesley or Drew), who reviews before anything reaches the designer. Name who did what in the work report.
- **Parallel when possible.** If your tool has subagents (Claude Code: the team in `context/standards/team.md`, plus the `design-critic` and `accessibility-auditor` checklists), dispatch independent work at the same time. Give each subagent the inputs, the knowledge-root path and the exact output format. They don't see this conversation.
- **No subagents** (claude.ai chat, some IDEs): do the same steps one after another. The result must be identical, just slower.
- **External skills** (Impeccable, Jakub, Emil, Figma, Playwright, Cinetic, HyperFrames): the designer never has to set them up. Before the first step that needs them, follow `context/standards/tool-setup.md`: run `bash scripts/doctor.sh core` (or `video`), explain in plain words what's missing, ask once, install with `--fix`, and read the new skills from the paths it prints. If something can't be installed, use the fallback the playbook names, and list what was missing at the end.
- **One consolidated answer.** Merge the subagent outputs, remove duplicates, resolve conflicts (SuperCharge and BCA rules win over generic advice) and lead with what to do next.

## 4. Always finish with a work report
Every playbook, every skill run end to end and every phase change ends with the **work report** in `context/standards/work-report.md`, in its exact structure:
- the skills used (BCA and external, and which were missing with the fallback used);
- what was done step by step, and **why**, each step citing the BCA standard it followed;
- outputs and links, assumptions and decisions;
- what needs a human and what was not done or tested;
- hub updates and the next moment.

Small refinements get a one-line confirmation instead.
