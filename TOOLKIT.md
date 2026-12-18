# Toolkit: external skills and connectors

BCA skills (in `skills/`) hold *our* way of working. External packs add specialist craft. BCA skills **call** them when they are installed and fall back gracefully when they are not.

**Designers don't need to install anything by hand.** The agent checks and installs what a job needs with `scripts/doctor.sh` ([tool-setup standard](context/standards/tool-setup.md)). To install everything up front instead, run `scripts/install-toolkit.sh core` (plus `video`), or one pack at a time with the commands below. Most packs use the open Agent Skills format, so `npx skills add` installs them for Claude Code, Codex, Cursor, Copilot and others.

## Core: everyone on the design team

| Pack | What it unlocks | Used by | Install |
|---|---|---|---|
| **Figma** (official plugin: MCP + skills) | Read and write Figma: `figma-use`, `figma-design-to-code`, `figma-code-connect`, `figma-generate-design`, `figma-generate-library` | `figma-handoff`, `design-review`, `design-qa`, `stakeholder-video` | Claude Code: `claude plugin install figma@claude-plugins-official` · Cursor: `/add-plugin figma` · Others: `npx skills add figma/mcp-server-guide` plus the MCP server `https://mcp.figma.com/mcp` |
| **Impeccable** | `critique`, `audit`, `polish`, `typeset`, `layout`, `colorize`, `animate`, `distill`, `clarify`, `harden`… | `design-review`, `design-qa` | Claude Code: `/plugin` → Discover → Impeccable. Any tool: paste the agent setup prompt from impeccable.style. Then run `/impeccable init` once, and answer its questions from PRODUCT.md and DESIGN.md. |
| **Jakub Krehel — Interfaces** | `better-interface` (ranked review), `better-ui`, `better-layout`, `better-typography`, `better-colors`, `better-accessibility`, `better-writing`, `build-design`. User-invoked only: `interface-review`, `break`, `state-machine`, `variant`, `explain-interface` | `design-review`, `design-qa` | `npx skills add jakubkrehel/skills` (Claude plugin: `/plugin marketplace add jakubkrehel/skills` then `/plugin install interfaces@interfaces`) |
| **Emil Kowalski — design engineering** | `emil-design-eng`, `apple-design` (Apple's interface and motion principles for the web), `animate`, `review-animations` | `design-review` (quality bar), `stakeholder-video` | `npx skills add emilkowalski/skills` |
| **Playwright CLI** | Drive a browser: screenshots at any viewport, flows, recordings | `design-qa`, `benchmark`, `stakeholder-video` | `npm i -g @playwright/cli@latest` then `playwright-cli install --skills` |

## Video: whoever makes stakeholder videos

| Pack | What it unlocks | Install |
|---|---|---|
| **Cinetic** (`Leonxlnx/cinetic`): `cinetic-studio`, the director, and `cinetic`, its Remotion kit | Leads every video: treatment, story, motion, sound, review scripts; the kit adds a motion and UI library with licensed sounds | `npx skills add Leonxlnx/cinetic` · Claude Code plugin: `/plugin marketplace add Leonxlnx/cinetic` then `/plugin install cinetic@cinetic` · needs Python 3.10+, FFmpeg, Node.js 22+ for the kit, and for the review tools `pip install numpy scipy skia-python uharfbuzz opencv-python-headless` |
| **HyperFrames** (HeyGen), alternative engine | HTML/CSS + GSAP compositions rendered to MP4, `/figma` and `/website-to-hyperframes` workflows | `npx skills add heygen-com/hyperframes` · needs Node.js 22+ and FFmpeg |
| **GSAP skills** | Correct GSAP timelines and easing (HyperFrames uses GSAP) | `npx skills add greensock/gsap-skills` |
| Remotion skills | General Remotion help next to the Cinetic kit | `npx skills add remotion-dev/skills` |

Virtual office: [Pixel Agents](https://github.com/pablodelucca/pixel-agents) (MIT) shows your main agent and its subagents as pixel characters in an office, on your own computer only. The agent installs it with `scripts/doctor.sh core --fix`, and a session-start hook opens it at `http://127.0.0.1:3100` (turn off with `BCA_OFFICE=0`). The same hook gives it the team's looks, open-plan office and desk stand-ins from [office/](office/README.md).

Video inspiration: [Lowkey](https://lowkey.so/), a gallery of product launch videos (hooks, demos, calls to action) to take concepts from.

## Optional: install when the job calls for it

| Pack | When | Note |
|---|---|---|
| **Taste** (`Leonxlnx/taste-skill`, skill `design-taste-frontend`) | Exploration and marketing pages only | Pushes toward bold, novel visuals. It overlaps with Impeccable and can fight SuperCharge in product UI. |
| **Vercel web-design-guidelines** | Quick rules review of UI code | Fetches its rules from the web on every run. It overlaps with Jakub's accessibility review. `npx skills add vercel-labs/agent-skills --skill web-design-guidelines` |
| **Ponytail** | Coded prototypes: makes the agent write less code | Developer-oriented. In Codex you must trust its hooks. `/plugin marketplace add DietrichGebert/ponytail` |
| **Anthropic `frontend-design`** | Building UI from scratch outside SuperCharge | `npx skills add anthropics/skills --skill frontend-design` |

## Connectors (MCP)

| Connector | Why | Status |
|---|---|---|
| Figma MCP | Live tokens, components and frames. Writing handover files | Included in the Figma plugin |
| Storybook MCP (`@storybook/addon-mcp`) | Lets agents read the real SuperCharge components and docs | GAP: engineering must add the addon to SuperCharge Storybook |
| Figma Code Connect | Agents get production component code from Figma frames | GAP: check with the DS team whether mappings exist |
| Mobbin MCP | Real screens from Amazon, eBay, Zillow, Uber… for `benchmark` | Optional, needs a Mobbin account |

## Bringing in other skills

Anyone can try any skill (community, a colleague's, their own). The BCA playbooks will use it if you ask, and the work report will say so. When a skill proves useful to more than one person, add it to this file through a pull request, noting which tier it belongs in and which BCA skill should call it. That is how it becomes the team default.

## Reviewed and not adopted

- **continuous-learning-v2** (everything-claude-code): hooks that auto-apply learned "instincts". Its security review flags that imported instincts can change behaviour automatically. Our learning loop goes through `release-learning` and pull requests instead.
- **Jakub `afk`**: runs unattended. Revisit once the skills are stable and evaluated.
- **GitHub spec-kit**: an engineering spec process, not a design one.
- Animation and 3D libraries from the old inventory (Three.js, Lottie, Motion Canvas, Theatre.js, Matter.js and others): these are libraries, not skills. Cinetic, HyperFrames and GSAP cover our video needs.

GAP: The old inventory listed these without a source. Send the links and they will be reviewed: `anti-slop-design-skills`, `thinkui`, `anti-ui-slop (uizze)`, `ui-moments`, `promo-video-skill`, `saas-product-demo-video`, `video-editing-skills`, `self-improving-agent`, `agent-retro`, `token-optimization`, plus the reference sites `60fps`, `beui`, `godly`, `recent-design` and `wonderlist`.

## "My skills are being ignored": checklist

1. **Restart the session** after installing. Most tools load skills only at session start.
2. Ask the agent *"Which skills do you have available?"*. If the skill isn't listed, it isn't installed where this tool looks (`npx skills list` shows where it went).
3. **Too many skills dilute triggering.** Codex, for example, budgets about 2% of context for the skill list and shortens descriptions when crowded. Install the core set, not everything.
4. **Name the skill when it matters**: "use design-review", "/impeccable critique".
5. Hooks (Impeccable, Ponytail) need approval in Codex (`/hooks`) and in Claude Code (workspace trust).
6. Nothing in this repository forbids external skills. If an agent says it can't use one, point it to this file.
