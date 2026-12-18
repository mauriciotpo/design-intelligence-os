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

**Find candidates by how they look, not only by name.** (Lesson from 2026-12: country chips were built from `Filter option` because the search used the word "chip" and its description said "Country". The pill-shaped `Badge` with `Icon=Country` and a flag swap was the exact match and was never searched.)
1. **Describe the reference first.** Screenshot every reference the designer gave (Figma, live site, prototype) and write down its visual traits: shape (pill, square, card), size, content (flag, icon, avatar, count), whether it is interactive, and its states.
2. **Search by trait as well as by name.** For each element, run at least three searches: its name ("chip"), its shape or role ("pill", "badge", "tag", "toggle"), and its content ("country", "flag"). Check the "Which component for what" table in [DESIGN.md](../../DESIGN.md#which-component-for-what) first.
3. **Compare variant properties, not descriptions.** For the top 3 candidates, read `componentPropertyDefinitions` (types, sizes, icon options, swaps) and say why each one fits or doesn't.
4. **A visual mismatch means a wrong candidate, not a DS gap.** If the result doesn't look like the reference (a different radius, height or shape), go back to step 2 before you write any gap. Write a gap only when no component's properties can produce the reference, and list the components you checked.

**Build it the way the DS file already works** (full rules: [context/standards/figma-build.md](../../context/standards/figma-build.md) §3–§6):
- Work on a Figma branch of the master file and show the designer before any merge.
- If the new piece belongs to an existing family, add it as a **variant of that set** (for example `Modal` → `Type=Terms and conditions`), not as a separate "proposal" section.
- Base parts go under **_Unpublished base components**. States go under **Examples in use**, each with a visible *Design note* label above it.
- A new page goes in its semantic place, in the file's order and naming. Fill every header layer; no `Typography`, no lorem ipsum.
- Documentation lives in the component description and in `context/design/ds-contributions/`, not in extra frames that break the page layout.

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
