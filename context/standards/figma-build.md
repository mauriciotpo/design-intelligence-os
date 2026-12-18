# Building in Figma (any agent, any file)

Rules for any agent that writes to Figma for BCA: screens, handovers or design-system contributions. They come from real corrections by the design lead. Follow them so that designers don't have to fix the same things again.

## 1. Always design in the handover structure
When a designer works with you, put the work in the **handover Overview layout from the first frame**: phase band, FLOW blueprint, then the LOGGED OUT / LOGGED IN / EDGE CASES / ERROR / LOADING-EMPTY columns, desktop and mobile. The spec is in [skills/figma-handoff/references/handoff-anatomy.md](../../skills/figma-handoff/references/handoff-anatomy.md). Exploration can live in a scratch area, but any screen meant to ship goes into this structure.

This removes the step of rebuilding the file at the end: the same file becomes the handover after `design-check`, the sign-off links to it, and after approval `sot-update` copies it into the source of truth.

## 2. Pick the component by how it looks and behaves
- **Match the reference's interaction, not the words in the request.** "Country and language selector" in a Hero that expands chips in place is a chip group, not a modal. Open the prototype or live page and note how it opens, what it shows and what changes before you choose a pattern.
- **Search by shape and content, not only by name** ("pill", "badge", "flag", not only "chip"). If your result doesn't look like the reference, you picked the wrong component; don't log it as a DS gap. Details: [ds-contribution](../../skills/ds-contribution/SKILL.md) step 1 and the [Which component for what](../../DESIGN.md#which-component-for-what) table.

## 3. Follow the design-system file's conventions
- Page structure: *Design system header* for each column, **_Unpublished base components** on the left, the published component in the middle, **Examples in use** on the right. Don't wrap things in "proposal" sections.
- If the new thing belongs to an existing family, add it **as a variant of that set** (for example `Modal` → `Type=Terms and conditions`), in the same grid.
- Base parts (a list row, a skeleton) go under *_Unpublished base components*, with the `_` prefix.
- States are shown as **examples with a visible label above each one** (*Design note* component from *Utility → Design annotations*), so nobody has to click to know which state they're looking at.
- A new page goes where it belongs semantically, keeping the file's order and naming (`      ↳ Chip selectors`, after `↳ Button groups`).
- Work on a Figma **branch** of the master file. Never edit the main file.

## 4. Fill every placeholder
- *Design system header* and similar instances carry placeholder layers: `Typography`, `Foundations`, `Component`, "Description text dolor sit…", "Additional resource (add link)". Set the breadcrumb, page title, heading and description to real copy, and hide unused links. Make the header span the content below it.
- `Button`'s default variant has placeholder icons switched on. Turn off `Icon leading` / `Icon trailing` unless you need them.
- `Notification` and `Alert` ship with "Button CTA", "Undo action", "Learn more" and lorem ipsum. Replace them or hide the actions.
- No lorem ipsum anywhere. Use PRD copy or realistic BCA copy, and label sample legal text as a sample.

## 5. Patterns we already decided
- An error after an action while a modal is open → `Notification` (Error icon) on the page, never an `Alert` inside the modal.
- Loading chips or other small inline options → a skeleton of the same shape that pulses, not a spinner.
- Selected `Badge` pill → Brand with `utility-brand-100` fill, `utility-brand-500` border and `utility-brand-700` text.
- Handover column bars: LOGGED IN/OUT blue, EDGE CASES amber, ERROR red, LOADING/EMPTY light blue (see the anatomy).

## 6. Plugin API pitfalls (Figma MCP `use_figma`)
- **Bound colours need a real base value.** When you bind a fill or stroke to a variable, build the paint with the token's resolved colour (`variable.resolveForConsumer(node).value`), not black or white. Otherwise some viewers show the fallback (a "black bar").
- Hidden layers inside instances are skipped by `findOne`/`findAll` unless you set `figma.skipInvisibleInstanceChildren = false`. Changes to a hidden layer (for example `Country 3`) silently don't happen.
- Roboto in the file doesn't render arrow glyphs (→ ↓). Use the `arrow-*` icon components, or words.
- A shadow's spread (focus rings) only shows when the node clips content.
- Images can't be copied between files from the cloud session (downloads from figma.com are blocked and image hashes don't resolve in another file). Ask the designer to paste them, or say clearly what is missing.
- After any write, take a screenshot and read it: clipped text, buttons squeezed to `FILL`, overlapping toasts and placeholders show up there.
