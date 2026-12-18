# 0007 — Enforce the important rules instead of only writing them

- **Date**: 2026-12-18
- **Status**: Accepted
- **Decider(s)**: Design lead
- **Feature / journey**: How agents work in this repository

## Context
Our most important rules ("never edit the master Figma files", "validate before merging", "the owner approves rule changes") existed only as text in `AGENTS.md`. An agent that forgets or misreads them meets no barrier. Anthropic's Claude Code guidance (claude.dev, 2026-12-16) recommends turning hard rules into deny rules, hooks and CI, using auto mode instead of reflexive approvals (testers caught about 14% of planted dangerous commands; auto mode blocked 89%), and scaling human review by risk.

## Options considered
1. Keep the rules as text and rely on the agent.
2. Enforce them: hooks, deny/ask rules, protected `main`, an owner gate for risky paths, a fresh AI reviewer.

## Decision
Option 2:
- `scripts/hooks/figma-guard.mjs` blocks non-read Figma tools on the master files listed in `context/standards/protected-figma-files.json`.
- `scripts/check.sh` runs as a Stop hook and keeps the session open while validation fails (up to 3 tries).
- `.claude/settings.json` denies credential reads and history-destroying git commands, and asks before production releases and sent messages.
- `scripts/auto-mode.mjs` (run by `setup.sh`) tells auto mode which places are BCA's.
- `validate` and `owner-gate` run on every PR. Paths in `.github/CODEOWNERS` need the lead's yes (in chat, or the `owner-approved` label). The repository stays on GitHub's free plan, which cannot enforce branch protection on private repositories (decided 2026-12-18: no paid plan), so agents keep the merge rule themselves and the auto-mode classifier backs it up.
- An optional Claude reviewer comments on every PR, following `REVIEW.md`.

## Consequences
- Writes to masters happen only in branches. The lead can override for one session with `BCA_ALLOW_MASTER_WRITE=1`.
- Agents act through the lead's GitHub account, so GitHub can't tell them apart. The label is the lead's explicit yes, and agents are denied from adding it.
- Hooks and deny rules apply to Claude Code started at the repository root and to the plugin. Cloud sessions and the Claude app don't load them, which is why CI and Figma permissions (view-only on masters for designers) remain the backstop.
