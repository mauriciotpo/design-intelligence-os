# BCA design workflow (AI-native, dual-track)

Generated from `site/assets/workflow.js`. Describe the moment to your AI; the `bca-design` router picks the playbook. Every playbook ends with a work report.

## Discovery · innovate and decide

### Opportunity

Open the initiative and gather what we know.

- **Say**: "Comecei a discovery de <opportunity>. Here are my notes: …"
- **AI does**: Creates initiatives/<id>/, reads PRODUCT.md, the journey maps, past decisions and KPIs, and lists the gaps that matter.
- **Skills**: `bca-design`, `discovery`, `product-context`
- **Human decision**: Designer and PM agree on the question and the decision deadline.
- **Deliver**: Initiative brief (track: discovery) with known facts and gaps.
- **Advance when**: The question and who has the problem are clear.
- **Next**: Research & benchmark

### Research & benchmark

Studies, competitors and the three bars.

- **Say**: "Research how buyers choose transport. Compare AUTO1, eBay and Amazon."
- **AI does**: Runs benchmark researchers in parallel: pattern bar (Amazon, eBay, Zillow), competitive bar (AUTO1), quality bar (Apple, Uber). Plans or synthesises studies with dated evidence.
- **Skills**: `research-study`, `benchmark` · subagents: benchmark-researcher ×3
- **Human decision**: Designer supplies screenshots behind login (AUTO1) and validates sources.
- **Deliver**: discovery/research.md and benchmark.md, with evidence in context/benchmarks/evidence/.
- **Advance when**: Enough evidence to explain the problem.
- **Next**: Synthesis & hypotheses

### Synthesis & hypotheses

Insights become testable bets.

- **Say**: "Write the hypotheses for this, with KPI and time-box."
- **AI does**: Turns insights into 1–3 hypotheses: KPI, baseline (or GAP), target, minimum signal, time-box, test method and a decision rule fixed before testing.
- **Skills**: `hypothesis`
- **Human decision**: Designer and PM agree the targets and the cheapest credible test.
- **Deliver**: discovery/synthesis.md and hypotheses.md; decision date in the brief.
- **Advance when**: Test is running or results are in.
- **Next**: Test & decide

### Test & decide

Apply the rule: persevere, pivot or stop.

- **Say**: "O teste terminou, validamos?"
- **AI does**: Compares results with the pre-set rule, notes confidence, and records the decision.
- **Skills**: `hypothesis`, `design-decision`
- **Human decision**: The decision owner confirms persevere, pivot or stop.
- **Deliver**: Decision record; brief moves to delivery (or stopped, keeping the learnings).
- **Advance when**: Persevere → the PRD is drafted from the hypotheses.
- **Go back when**: Pivot → new hypotheses. Stop → learnings kept.
- **Next**: Persevere → PRD intake · Pivot → Synthesis & hypotheses

### Post-release

Results vs hypotheses; new ideas.

- **Say**: "Como performou depois de um mês?"
- **AI does**: Computes KPIs against the hypotheses, records learnings in the hub, and files new opportunities as ideas.
- **Skills**: `post-release`, `hypothesis`, `release-learning`
- **Human decision**: PM and designer agree what to pursue next.
- **Deliver**: Release record, updated context, new ideas in initiatives/.
- **Advance when**: Strong signal → new opportunity.
- **Next**: New opportunity → Opportunity

## Delivery · quality and handover

### PRD intake

Check readiness, ask what is missing.

- **Say**: "O PO mandou esse PRD, dá pra começar?"
- **AI does**: Maps the PRD onto the BCA one-page format (01–08), scores each section, asks the designer questions with defaults, offers a paste-ready message to the PO, and tags design proposals for confirmation.
- **Skills**: `prd-to-design`, `prd`
- **Human decision**: Designer answers or accepts defaults; PO confirms the proposals.
- **Deliver**: Normalised PRD with sources tagged (PO, design proposal, GAP).
- **Advance when**: No blocking gaps left.
- **Next**: Design

### Design

Flow first, then on-system screens.

- **Say**: "Usa os defaults e cria as telas."
- **AI does**: Drafts the FLOW card, then generates first-draft screens in Figma with SuperCharge library components: all states, desktop and mobile, in the handover structure. It writes in your file or a branch, never in the master DS library.
- **Skills**: `prd-to-design`, `ds-contribution` · external: Figma figma-use, figma-generate-design
- **Human decision**: The designer owns every decision and iterates.
- **Deliver**: Figma file <Feature> | Source of truth (Qn) with the Overview phase bands.
- **Advance when**: Design ready for review.
- **Next**: Check & review meetings

### Check & review meetings

Score it, fix it, prepare the reviews.

- **Say**: "Tá pronto? <Figma link> · Tenho review amanhã."
- **AI does**: Critique, accessibility and benchmark checks run in parallel; one scored fix list (35 points); a pre-read for the review meeting; decisions logged afterwards.
- **Skills**: `design-check`, `design-review`, `design-decision` · subagents: design-critic, accessibility-auditor · external: Impeccable, Jakub, Emil apple-design
- **Human decision**: Review meetings with the director, PM and PO.
- **Deliver**: Fixes applied; meeting feedback resolved.
- **Advance when**: Feedback resolved, ready for sign-off.
- **Go back when**: Changes needed → back to Design.
- **Next**: Changes needed → Design · Director sign-off

### Director sign-off

Final design approval to develop.

- **Say**: "Prepara o sign off."
- **AI does**: Writes the sign-off post in the team format (context, goal, KPIs, before/after, flow, links) with status 🔁 Waiting Sign Off.
- **Skills**: `design-sign-off`
- **Human decision**: The design director approves: ✅ Signed Off.
- **Deliver**: Signed-off post; signed_off date in the initiative.
- **Advance when**: Signed off → handover, and a source-of-truth proposal.
- **Go back when**: Changes requested → back to Check.
- **Next**: Changes requested → Check & review meetings · Handover · Signed off → SoT proposal

### Handover

Standard file, DS reuse, dev summary.

- **Say**: "Vou entregar pro dev."
- **AI does**: Audits or builds the handover file (Overview phases, Prototype, Components & Specs, Documentation & QA, Cover), documents new components for the DS team, writes a paste-ready summary for Monday and, if you want one, makes a stakeholder video.
- **Skills**: `ship-to-dev`, `figma-handoff`, `ds-contribution`, `stakeholder-video` · subagents: handoff-builder · external: Figma plugin, Cinetic (video, optional)
- **Human decision**: Designer walks devs through it.
- **Deliver**: Handover file, DS contributions, dev summary.
- **Advance when**: Devs start building.
- **Next**: Build & design QA

### Build & design QA

Compare the build with the design.

- **Say**: "Subiu em staging: <URL>."
- **AI does**: Captures 1440 / 768 / 360, compares with Figma, checks states, tokens, accessibility and German at 360px; loops at most 3 rounds; records print vs design on the QA page.
- **Skills**: `verify-and-release`, `design-qa` · subagents: qa-inspector, accessibility-auditor · external: Playwright CLI
- **Human decision**: Devs fix blockers; designer accepts the minors.
- **Deliver**: QA verdict with honest coverage.
- **Advance when**: No blockers left.
- **Go back when**: Blockers → fix and re-check.
- **Next**: Release

### Release

Shipped: As-Is and go-live.

- **Say**: "Lançou."
- **AI does**: Marks the initiative released, writes the As-Is note and proposes GO LIVE in the source of truth.
- **Skills**: `verify-and-release`, `release-learning`
- **Human decision**: PO confirms the release date.
- **Deliver**: Brief track: released; post-release due date.
- **Advance when**: Measurement window ends → post-release.
- **Next**: Window ends → Post-release · Go live → SoT proposal

## Source of truth · owner reviews

### SoT proposal

Designer’s AI prepares the change.

- **Say**: "Coloca no source of truth."
- **AI does**: Creates a branch of the master Figma file (SoT · quarter · initiative), places the signed-off frames with labels, writes the proposal record and opens a PR. It cannot edit the master file: a safety hook blocks any write there, so the change lives only in the branch.
- **Skills**: `sot-update` · external: Figma create_branch
- **Human decision**: None yet: waits for the owner.
- **Deliver**: Branch, proposal record, PR.
- **Advance when**: Owner reviews.
- **Next**: Owner review

### Owner review

One person decides what enters.

- **Say**: "Quero revisar o que tá entrando no SoT."
- **AI does**: Builds the queue from the feed’s attention list, checks sign-off, placement, frames, DS use and conflicts.
- **Skills**: `sot-review`
- **Human decision**: The design lead approves, requests changes or rejects. Only the lead merges into the master file.
- **Deliver**: Merged branch; journey maps and initiatives updated.
- **Advance when**: Approved.
- **Go back when**: Changes requested → proposal.
- **Next**: Changes → SoT proposal · Approved → Master SoT & timeline

### Master SoT & timeline

Quarter pages and the Vercel timeline.

- **Say**: "Mostra o que sai em Q3."
- **AI does**: On every merge the hub publishes the timeline feed (initiatives, flags, attention) and triggers the Vercel timeline to rebuild.
- **Skills**: `sot-review`
- **Human decision**: Director and stakeholders browse by date and flags.
- **Deliver**: Up-to-date master file and timeline.

> Entry point: **PRD from a PO** → PRD intake

## How it runs on your computer

1. **Set up once**: Clone design-intelligence-os and run bash scripts/setup.sh. That is the only command a designer ever types.
2. **Tools install themselves**: Before a job, the AI checks what it needs (Figma skills, Playwright, Cinetic for video, the virtual office), explains it in plain words, asks once and installs it.
3. **Auto mode, with locks**: A safety check approves routine steps, so you are not clicking "approve" all day. Some things always stop for you: publishing to production, sending messages, deleting history. The master Figma files can only change through a branch.
4. **Your virtual office**: When Claude Code starts, a pixel-art office opens at 127.0.0.1:3100 (Pixel Agents, only on your computer). The main Claude is the playbook you started; every subagent it sends to check, research or QA appears as another character, so you can see who is working, who is waiting for you and who has finished.
5. **It checks itself**: Before saying it is done, the AI runs the knowledge-base checks and fixes what fails (up to three tries). Changes to the team’s rules wait for the design lead’s yes.
6. **A report at the end**: Every playbook ends with a work report: skills used, what was done and why, outputs, assumptions, what needs you, and the next moment.
