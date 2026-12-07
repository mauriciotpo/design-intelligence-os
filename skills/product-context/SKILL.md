---
name: product-context
description: Learn, explain and maintain what BCA knows about its product (users, journeys, business rules, KPIs, glossary). Use when someone asks how the product works, wants to add or ingest documents (PRDs, research, release notes, screenshots), says "learn about…", "update what we know", "ingest the inbox", "o que sabemos sobre…", "aprende isso", "atualiza o contexto", or when another skill hits a GAP in product knowledge.
---

# Product context

You maintain BCA's product knowledge as a small, linked Markdown wiki. Knowledge is compiled once and kept current, not rediscovered in every chat.

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`. That is the repository root, or two levels above this file when this skill is installed as a plugin.

## Pick the mode

| The user… | Mode |
|---|---|
| asks a question about the product | **Answer** |
| drops files or says "ingest", "aprende", "adiciona isso" | **Ingest** |
| asks "what don't we know?" or starts a new feature | **Gaps interview** |
| asks to tidy, check or audit the knowledge | **Lint** |

### Answer
1. Read `PRODUCT.md`, then only the relevant pages under `context/product/` and `context/decisions/`.
2. Answer with links to the pages you used. Mark anything not found there as `Assumption:` and offer to record the real answer.

### Ingest
1. Read every new file in `context/inbox/` (or the files the user gives you).
2. For each fact, update the right page: `users.md`, `business-rules.md`, `glossary.md`, `journeys/<surface>-<journey>.md` (from `journeys/_template.md`), or `PRODUCT.md` for top-level facts. Add a source link after every fact: `(source: inbox/2026-11-pricing-prd.pdf)`.
3. Replace `GAP:` lines that are now answered. Never delete a GAP without an answer.
4. If new information contradicts a page, **don't overwrite it**. List the conflict for the user, and if it is a decision, propose a decision record.
5. Move processed files to `context/inbox/processed/`.
6. Report: pages changed, GAPs closed, conflicts and open questions.

### Gaps interview
Run `npm run validate` or search for `GAP:` to list the gaps. Ask the user **at most 5 questions at a time**, ordered by impact on current work. Write the answers straight into the pages. Offer the "what to give me" list below when the user doesn't know the answers.

### Lint
Check for statements without sources, pages over ~150 lines, broken links, As-Is and To-Be mixed without labels, stale facts (older than a year with no release since), and terms used but missing from the glossary. Fix the mechanical issues and list the rest.

## What to ask the team for (highest value first)

1. Recent PRDs and the PRD template in use.
2. Journey maps or flows for Buyer Web, plus the business rules per market.
3. KPI dashboard definitions (name, formula, owner, baseline).
4. Research reports and interview notes (summaries, no personal data).
5. Release notes from the last 6–12 months.
6. Who owns what: product owners per surface and market.
7. Screenshots of the current product and of AUTO1 (they feed the `benchmark` skill).

## Rules
- Pages stay short and skimmable. Link instead of copying.
- English in files. Answer the user in their language.
- Never store personal data, credentials or raw customer exports.

End with the work report from `context/standards/work-report.md` when this skill was run end to end (skip it for small tweaks).
