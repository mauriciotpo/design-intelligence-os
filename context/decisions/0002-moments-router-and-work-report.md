# 0002 — Designers trigger playbooks by moment, and every major step ends with a work report

- **Date**: 2026-12-07
- **Status**: Accepted (pending team review of the PR)
- **Decider(s)**: Design lead
- **Feature / journey**: Team tooling

## Context
Designers use their own Claude, Codex or other accounts, and there is no organisation-level setup. Expecting people to remember skill names ("call design-review, then figma-handoff…") does not work. Skills were ignored in the proofs of concept.

## Options considered
1. Teach everyone the skill names.
2. One "do everything" skill.
3. A router skill (`bca-design`) plus four moment playbooks (`kickoff`, `design-check`, `ship-to-dev`, `verify-and-release`) that orchestrate the single skills and subagents, loaded automatically by hooks in Claude Code and by a global AGENTS.md pointer in Codex.

## Decision
Option 3. Designers describe what they are doing, and the router picks the playbook. Each playbook asks once for inputs, runs independent checks in parallel where subagents exist, gates on blockers, and asks before writing outside the chat. Every playbook and every end-to-end skill run ends with the work report (`context/standards/work-report.md`), so people see which skills ran, what was done and why.

## Consequences
- Distribution without an organisation: `scripts/setup.sh` (Claude Code plugin from a local clone, plus a Codex/Cursor bundle) and `dist/bca-design.zip` for the Claude app.
- The Claude app has no subagents or hooks, so the playbooks run sequentially there.
- To measure: the moment prompts in `evals/triggers.md`, plus whether designers still have to name skills.
