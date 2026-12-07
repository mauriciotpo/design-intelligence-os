# 0001 — Restructure design intelligence around skills and context

- **Date**: 2026-12-07
- **Status**: Accepted (pending team review of the PR)
- **Decider(s)**: Design lead
- **Feature / journey**: Team tooling

## Context
The first version of this repository (commit `93b376b`) was a verification engine. It had a CLI with routing, intake and probe commands, a synthetic fixture, and evidence gates. In proofs of concept, designers found it hard to use. Installed skills such as Impeccable were ignored because the instructions told agents not to use any external capability without an owner-approved revision. The repository held almost no product or design-system knowledge and no `SKILL.md` files.

## Options considered
1. Keep the engine and add knowledge on top of it.
2. Move to a hosted knowledge base (for example, Bedrock).
3. Restructure around the open standards agents already read: `AGENTS.md`, `DESIGN.md` (Google Stitch format), Agent Skills (`SKILL.md`), and MCP for live Figma and Storybook data.

## Decision
Option 3. Knowledge lives as short Markdown pages in `context/`. Procedures live as skills with templates and checklists. Real SuperCharge tokens come from Figma. External skill packs are curated in `TOOLKIT.md` and orchestrated by BCA skills rather than blocked. A validator replaces the gates.

## Consequences
- Designers get one entry point (`AGENTS.md`) and named skills for recurring work.
- The release-loop idea from v1 survives as the `release-learning` skill.
- Lost: the fixture-based verification and evidence hashing. They remain in Git history if ever needed.
- To measure: skill trigger rate and output quality via `evals/`, and how often designers start from scratch in a chat.
