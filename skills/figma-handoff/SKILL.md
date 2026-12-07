---
name: figma-handoff
description: Prepare or audit a design handover in Figma so it always has the same BCA structure (cover, flow, screens per breakpoint, states, specs, components, copy, accessibility, analytics, changelog). Use for "prepare the handoff", "handover to dev", "get this ready for engineering", "is this file ready for dev", "prepara o handoff", "organiza o Figma para dev".
---

# Figma handoff

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`. The standard is [references/handoff-anatomy.md](references/handoff-anatomy.md). Every handoff follows it, whoever made it.

## Before you touch Figma
- You need the Figma MCP, and ideally the Figma plugin with its skills. **Load `figma-use` before any `use_figma` call** (it's mandatory). Use `figma-code-connect` if components are mapped to code.
- Ask for: the Figma file or page link, the PRD link, and the target release. Read the PRD's states table. It drives the States section.

## Mode A — Audit (default, read-only)
1. Read the page structure (`get_metadata`) and screenshots of each section.
2. Check against the anatomy checklist, section by section:
   - Every screen exists at every required breakpoint.
   - Every state from the PRD is drawn.
   - Components are SuperCharge library instances (not detached), with tokens instead of raw values.
   - Frames follow the naming convention. Copy is final, with German variants where needed.
   - Annotations use the *Design annotations* component from the SuperCharge Utility page.
3. Report a checklist with ✓, ✗ or n/a per item, then a short fix list. Offer Mode B.

## Mode B — Build or fix (writes to Figma, ask first)
1. Confirm with the user which page you will create or modify. **Never edit the working design pages.** Create or refresh a page named `🚀 Handoff — <feature> — <release>`.
2. Build the sections in anatomy order. Place **instances or references of the existing frames**. Don't redraw the designs.
3. Add the cover, flow map, state matrix, spec annotations, component inventory (with DS gaps flagged), copy table, accessibility notes, analytics table and changelog.
4. Take a screenshot of each section and verify it against the checklist. Fix what fails, up to 3 passes, then report what remains.

## After
- Link the handoff page in the PRD.
- Raise DS gaps found (custom or detached components) in the report.
- Remind the team that `design-qa` uses this page as the source of truth after build.

End with the work report from `context/standards/work-report.md` when this skill was run end to end (skip it for small tweaks).
