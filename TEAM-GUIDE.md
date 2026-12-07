# How the design team uses BCA Design Intelligence

**The idea**: you say what you're doing. The AI knows BCA's way of doing it, runs every step, and ends with a report of what it did and why. You never need to remember skill names or processes.

## Set up once (10 minutes)

You need access to this GitHub repository. Then:

| You use… | Do this | What you get |
|---|---|---|
| **Claude Code** (desktop app's Code tab or terminal), recommended | `git clone` this repo, then `bash scripts/setup.sh --with-toolkit` | Everything: playbooks, parallel subagents, automatic routing, Figma, video rendering |
| **Claude app** (chat on web or desktop) | Download `bca-design.zip` (ask the repo owner, or run `npm run bundle`) and upload it in **Customize → Skills**. Also turn on the Figma connector. | Playbooks and knowledge, run step by step (no subagents, no local video rendering) |
| **Codex / Cursor** | `bash scripts/setup.sh` | The same skill bundle and a global pointer so the agent uses it |

**Update**: re-run `bash scripts/setup.sh` (Claude app: upload the new zip) whenever the team announces a new version.

## Daily use: describe the moment

| You're… | Say something like | The AI runs |
|---|---|---|
| Starting something | "Starting the saved-search alerts feature. Notes: …" | **kickoff**: what we know, benchmarks (Apple/Uber, Amazon/eBay/Zillow, AUTO1), problem framing, PRD draft, decisions to make |
| Checking your work | "Is this ready? <Figma link>" | **design-check**: critique, accessibility and benchmarks in parallel, one scored fix list |
| Handing over | "Vou entregar pro dev: <Figma link>, PRD <link>" | **ship-to-dev**: checks, blocker fixes, Figma handoff page in the standard structure, prototype check, source-of-truth update, optional video, dev summary |
| After the build | "Subiu em staging: <URL>" / "It shipped" | **verify-and-release**: design QA loop, then release learnings back into the hub |
| Anything single | "Write a PRD…", "Help us choose A or B", "Make a 60s video for leadership", "How does collection work in DE?" | The matching skill |

The AI asks **once** for what's missing (with defaults you can accept by saying "go"), then works. It asks again only before writing outside the chat, such as editing Figma or opening a pull request.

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
