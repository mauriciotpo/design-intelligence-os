---
name: ds-contribution
description: Check whether a design reuses SuperCharge correctly and, when something new is needed (component, variant, pattern or token), document a design-system contribution with usage, anatomy, variants, states, tokens, accessibility and content rules for the DS team. Use for "is this in the design system?", "new component", "DS gap", "document this component", "contribuição pro design system", "isso existe no DS?", and inside ship-to-dev.
---

# Design-system contribution

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

## 1. Reuse audit
For every element in the frames:
- Is it a SuperCharge library instance (not detached), with the right variant?
- Does it use semantic tokens (DESIGN.md)?

Use the Figma MCP (`search_design_system`, `get_metadata`) to find the closest existing component for anything custom.

Classify each element:
- **Reuse**: the library component as-is.
- **Compose**: built from existing components (fine, and could become a pattern).
- **Variant gap**: an existing component needs a new variant or state.
- **New**: nothing fits.

The aim is to **reach Reuse or Compose first**. Propose how before accepting Variant gap or New.

## 2. Contribution doc (Variant gap or New only)
Create `context/design/ds-contributions/<yyyy-mm>-<name>.md`:

```markdown
# DS contribution: <name>  — status: Proposed | Accepted | In library | Rejected
- Initiative: initiatives/<id> · Requested by: <designer> · DS owner: <name>
- Figma (proposal): <node link> · Closest existing: <component + why it doesn't fit>
## Problem & usage
When to use / when not. Which BCA journeys need it (≥2 is a strong case).
## Anatomy · Variants · Sizes
## States
default · hover · focus (2px + 4px #278AE3 ring) · pressed · disabled · loading · error · empty
## Tokens
Only semantic tokens. List any new token needed and why.
## Accessibility
Role, name, keyboard, focus order, announcements, contrast pairs, target size.
## Content
Labels, character limits, German at 360px.
## Code notes
Expected props, and the Storybook story to add (with the Code Connect mapping if used).
```

## 3. Hand over to the DS team
- Add the contribution to the list in `context/design/ds-contributions/README.md`.
- If the user agrees, build the proposal component on a separate Figma page (load `figma-use` first, and never edit the library itself).
- Flag it in the handoff's Components section, in red, with the link.
- When the DS team accepts it, update the status and, later, `DESIGN.md`.

End with the work report in `context/standards/work-report.md` when this skill was run end to end (skip it for small tweaks).
