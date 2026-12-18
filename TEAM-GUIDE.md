# How the design team uses BCA Design Intelligence

**The idea**: you say what you're doing. The AI knows BCA's way of doing it, runs every step, and ends with a report of what it did and why. You never need to remember skill names or processes.

## Set up once (10 minutes)

You need access to this GitHub repository. Then:

| You use… | Do this | What you get |
|---|---|---|
| **Claude Code** (desktop app's Code tab or terminal), recommended | `git clone` this repo, then `bash scripts/setup.sh`. Extra tools (Figma, Cinetic for video…) are installed by the AI itself when a job needs them: it explains and asks first. | Everything: playbooks, parallel subagents, automatic routing, Figma, video rendering |
| **Claude app** (chat on web or desktop) | Download `bca-design.zip` (ask the repo owner, or run `npm run bundle`) and upload it in **Customize → Skills**. Also turn on the Figma connector. | Playbooks and knowledge, run step by step (no subagents, no local video rendering) |
| **Codex / Cursor** | `bash scripts/setup.sh` | The same skill bundle and a global pointer so the agent uses it |

**Then turn on your virtual office (recommended).** Open Claude Code in this folder and say *"liga o meu escritório virtual"*. The AI installs it and sets up your team. From then on, every time you start Claude Code here, the office opens in your browser: you see who is working, and you can talk to Morgan, your Team lead, right there. See [Watch your agents](#watch-your-agents-the-virtual-office) below.

**Update**: re-run `bash scripts/setup.sh` (Claude app: upload the new zip) whenever the team announces a new version.

## Let the AI work in auto mode

Use **auto mode** in Claude Code (it is the default on Pro, Max and Team plans; otherwise press Shift+Tab until it shows "auto"). A safety classifier checks every action, so you don't click "approve" dozens of times. People who approve every prompt stop reading them: in Anthropic's study, testers caught only about 14% of dangerous commands, against 89% for auto mode.

The setup script also tells auto mode which places are BCA's (our GitHub repositories, our Figma, our Vercel project), so routine work there isn't blocked.

Some actions still always stop and wait for you, on purpose:
- publishing to production;
- sending an email or message;
- deleting history in git.

And the AI **cannot** write to the master Figma files ("DA vs. Source of truth" and "Super Charge DS"): it works in a branch and the design lead merges.

**Optional AI reviewer on pull requests:** add a repository secret `CLAUDE_CODE_OAUTH_TOKEN` (create it with `claude setup-token`) or `ANTHROPIC_API_KEY`, and run `/install-github-app` once in Claude Code. From then on, a fresh Claude comments on every pull request using [REVIEW.md](REVIEW.md).

## Watch your agents: the virtual office

When you start Claude Code, a small pixel-art office opens in your browser (the first time on its own; afterwards at http://127.0.0.1:3100). Each character is a member of your team, always with the same name and colours: Morgan (the Team lead, your chat), Harper, Wesley and Drew (the leads), and the specialists they bring in. The whole team is in [context/standards/team.md](context/standards/team.md); ask anyone by name. You can see who is working, who is waiting for you, and who has finished.

**You can also work from the office.** Press **+**, pick the *BCA Design Intelligence* folder, and Morgan sits down at a desk with a chat (a Claude Code terminal, using your own Claude plan). Talk to Morgan exactly as you would in the Code tab: the same team, skills, rules and locks apply, and the leads report back there. When Morgan brings in Gray or Harper, you see them walk in.

It runs only on your computer and shows only your own sessions. The office link carries a private token: don't share it, since it lets whoever has it work in your folder. For more precise status, open the office's Settings and turn on its Claude hooks (optional). To switch it off, start Claude Code with `BCA_OFFICE=0`.

## Daily use: describe the moment

We work in **dual-track agile**. You don't need to say which track you're in. Describe what you're doing.

**Not sure where to start?** Say *"quero começar um trabalho"*. Morgan checks `initiatives/` for work already under way, then asks what you have:

- **A PRD from the PO** → that's the start of delivery. Attach it and say "o PO mandou esse PRD".
- **A problem or idea, no PRD** → that's discovery. Say "comecei a discovery de <topic>".
- **Designs in Figma already** → bring the PRD too. Without it, the check can judge quality but not whether the design meets the requirements.
- **Something built** → staging or live: "subiu em staging" or "como performou".

Want to try the process first? Use a real or past PRD: it shows the whole flow from the start.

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
