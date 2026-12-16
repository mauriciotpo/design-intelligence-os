# How the design team uses BCA Design Intelligence

**The idea**: you say what you're doing. The AI knows BCA's way of doing it, runs every step, and ends with a report of what it did and why. You never need to remember skill names or processes.

## Set up once (10 minutes)

You need access to this GitHub repository. Then:

| You use… | Do this | What you get |
|---|---|---|
| **Claude Code** (desktop app's Code tab or terminal), recommended | `git clone` this repo, then `bash scripts/setup.sh`. Extra tools (Figma, Cinetic for video…) are installed by the AI itself when a job needs them: it explains and asks first. | Everything: playbooks, parallel subagents, automatic routing, Figma, video rendering |
| **Claude app** (chat on web or desktop) | Download `bca-design.zip` (ask the repo owner, or run `npm run bundle`) and upload it in **Customize → Skills**. Also turn on the Figma connector. | Playbooks and knowledge, run step by step (no subagents, no local video rendering) |
| **Codex / Cursor** | `bash scripts/setup.sh` | The same skill bundle and a global pointer so the agent uses it |

**Update**: re-run `bash scripts/setup.sh` (Claude app: upload the new zip) whenever the team announces a new version.

## Daily use: describe the moment

We work in **dual-track agile**. You don't need to say which track you're in. Describe what you're doing.

| Track | You say something like | The AI runs |
|---|---|---|
| **Discovery** | "Research how buyers pick transport. AUTO1 and eBay too." / "Comecei a discovery de alertas" | **discovery**: initiative folder, what we know, benchmarks across the three bars, studies, synthesis, hypotheses with KPI and time-box, go/no-go |
| Discovery · decision | "O teste terminou, validamos?" | **hypothesis review**: applies the decision rule we set in advance, then records the decision |
| **Delivery** · PRD arrives | "O PO mandou esse PRD" (attach or paste it) | **prd-to-design**: readiness check, questions back to you (with defaults), a message for the PO if needed, the flow, then first-draft screens in Figma with SuperCharge in the handover structure |
| **Delivery** · check | "Is this ready? <Figma link>" / "tenho review amanhã" | **design-check**: critique, accessibility and benchmarks in parallel, one scored fix list, plus a pre-read for the review meeting |
| **Delivery** · handover | "Vou entregar pro dev: <Figma>, PRD <link>" | **ship-to-dev**: checks, design-system reuse and contribution docs, the sign-off post, the Figma handover file in the team structure (Overview phases, Prototype, Components & Specs, Documentation & QA, Cover), prototype check, initiative update, optional video, dev summary |
| **Delivery** · build | "Subiu em staging: <URL>" / "Lançou" | **verify-and-release**: design QA loop, initiative marked released |
| **Post-release** | "Como performou o checkout depois de um mês?" | **post-release**: KPIs against the hypotheses, learnings into the hub, new ideas back into discovery |
| Anything single | "Write a PRD…", "Help us choose A or B", "Document this new component", "Make a video about this new concept" | The matching skill |

The AI asks **once** for what's missing (with defaults you can accept by saying "go"), then works. It asks again only before writing outside the chat, such as editing Figma or opening a pull request.

## The source of truth: you propose, the owner merges

The master Figma file (*DA vs. Source of truth*, one page per quarter) is never edited directly. After your sign-off, the AI prepares a **proposal**: a Figma branch with your signed-off frames placed in the right quarter, area and step, plus a short record and a pull request. The design lead reviews and merges. You do nothing extra: `ship-to-dev` and `verify-and-release` start it for you.

## What you always get back: the work report

Every big step ends with a [work report](context/standards/work-report.md):
- which skills were used, and which were missing;
- what was done step by step, and **why**, each step pointing to the BCA standard it followed;
- the outputs and links;
- the assumptions to confirm and what needs a human;
- what wasn't done or tested;
- knowledge updates for the hub;
- the next moment.

Small tweaks get a one-line answer.

## Help the brain get smarter

- Have a PRD, research, release notes or AUTO1 screenshots? Put them in `context/inbox/` (or send them to the repo owner) and say "ingest the inbox".
- If the AI did something the wrong way, tell the repo owner. The fix goes into the skill, so it doesn't happen again for anyone.

## If it doesn't seem to use the BCA way
1. Restart the session after setup or updates.
2. Ask "which skills do you have?". You should see `bca-design`.
3. Say "use bca-design" once. If that was needed, report it so the routing gets improved.
