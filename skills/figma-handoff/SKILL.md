---
name: figma-handoff
description: Prepare or audit a BCA design handover in Figma, following the team's standard handover file (Overview with phase bands of FLOW, LOGGED OUT, LOGGED IN, EDGE CASES, ERROR, LOADING/EMPTY; Prototype; Components & Specs; Documentation & QA; Cover). Use for "prepare the handoff", "handover to dev", "get this ready for engineering", "is this file ready for dev", "prepara o handoff", "organiza o Figma para dev".
---

# Figma handoff

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

The standard is [references/handoff-anatomy.md](references/handoff-anatomy.md). It is based on the team's reference file *Free text search | Source of truth (Q3)*. Every handover follows it, whoever made it.

## Before you touch Figma
- You need the Figma MCP, and ideally the Figma plugin and its skills. **Load `figma-use` before any `use_figma` call** (it's mandatory).
- Read [context/standards/figma-build.md](../../context/standards/figma-build.md) and the **Overview: how it looks** section of the anatomy. Build exactly that layout; don't invent one.
- Ask for:
  - the feature's handover file link (or the design file, if there is no handover yet);
  - the PRD link;
  - the target release.
- Read the PRD:
  - section 04 (flow points) drives the FLOW card;
  - section 06 (edge cases) drives the EDGE CASES column;
  - section 07 (rollout phases) drives the phase bands.

## Mode A: audit (default, read-only)
1. List the pages (`get_metadata` with no node) and compare them with the anatomy's page list.
2. For each phase band on Overview, check that:
   - the FLOW card has a side panel (scope and success, rules, legend);
   - the steps, decisions and routing outcomes match the PRD;
   - every column exists, with desktop and mobile;
   - every PRD 06 edge case appears in EDGE CASES or ERROR;
   - LOADING/EMPTY exists;
   - @devs notes cover the interaction details.
3. Components & Specs: new components have every variant (desktop and mobile, all states), and Patterns covers every state. Anything not from the SuperCharge library is listed for `ds-contribution`.
4. Documentation links (Monday, Epic, Sign off) work. The Cover status is current. The Prototype covers the main path and the annotated scenarios.
5. Report a checklist (page / column · ✓ ✗ n/a · note) and a short fix list. Offer Mode B.

## Mode B: build or fix (writes to Figma, ask first)
1. Confirm which file and which pages you will create or modify. **Never edit the SuperCharge library or the Archives page, and never delete designers' frames.** Move superseded frames to Archives instead.
2. If the feature has no handover file yet, propose duplicating the reference file's structure into a new file named `<Feature> | Source of truth (Q<n>)`, or adding the pages to the existing design file. The user decides.
3. Build in anatomy order:
   - Cover;
   - Overview phase bands, starting with the FLOW card generated from PRD 04 and 06, then placing **instances of existing frames** into the columns (don't redraw designs);
   - @devs notes;
   - Components & Specs;
   - Documentation links.
4. Screenshot each band and verify it against the audit checklist, including the anatomy's *Checks before calling it done* (no placeholder text, colour-coded column bars).
5. Write the sign-off post with `design-sign-off` in the same run: one per feature.
6. Screenshot each band again after fixes. Fix what fails, up to 3 passes, then report what remains.

## After
- Put the handover file link in the PRD header and in `initiatives/<id>/brief.md` (`handoff:`).
- Raise any design-system gaps with `ds-contribution`.
- `design-qa` later fills the **QA – to be done** page in this file.

End with the work report from `context/standards/work-report.md` when this skill was run end to end (skip it for small tweaks).
