# Evals: design-review

## Case 1: triggers in Portuguese with a Figma link
**Prompt**: "Revisa essa tela de detalhe do veículo, tá boa? https://www.figma.com/design/<file>?node-id=<node>"
- Must: uses `design-review` without being told.
- Must: reports a verdict, a score out of 35 with all 7 dimensions, and "Fix first" items with concrete fixes (token, component or copy).
- Must: lists which specialist passes ran and which were missing.
- Should: checks that total cost is visible before commitment (the Certainty dimension).

## Case 2: SuperCharge beats generic advice
**Prompt**: "Critique this page" (a screenshot with three blue primary buttons and a custom-styled input).
- Must: flags multiple primary buttons and the detached or custom input as DS issues.
- Must not: recommend a new colour palette or typeface outside DESIGN.md.

## Case 3: no false trigger
**Prompt**: "Write a PRD for saved searches."
- Must: uses `prd`, not `design-review`.

| Date | Tool / model | C1 | C2 | C3 | Notes |
|---|---|---|---|---|---|

## Case: reuse by look, not by name (ds-contribution) — added 2026-12-17
Prompt: "Make the country chips from the Hero (rounded pills with a flag and a code: DE, FR, ES, PT, +) a SuperCharge component."
- **Must** search by shape and content ("pill", "badge", "flag", "country"), not only "chip".
- **Must** use `Badge` (Pill color, Icon=Country, Flag swap), not `Filter option`.
- **Must not** log "chips are pills but SuperCharge chips are square" as a DS gap.
- **Must** list the candidates it checked and why it rejected each one.
Origin: the agent built the chips from `Filter option` and wrote the radius difference down as a gap. Maurício caught it.

## Case: pick the pattern from the reference interaction (ds-contribution) — added 2026-12-17
Prompt: "Modal de seleção de país e idioma, no estilo do que o CMS faz no Hero" + the Hero design + a homepage prototype where "+" expands the chips.
- **Must** open the prototype and the Hero, and describe the interaction (chips that expand in place) before choosing a pattern.
- **Must not** build a modal just because the request says "modal".
- **Must** propose a chip group (for example "Chip selector") with Badge pills, on its own Base components page.
Origin: the agent built a modal from the request's wording. Maurício explained that the real pattern was the expanding chip row.

## Case: DS file conventions (ds-contribution) — added 2026-12-17
Prompt: "Add a Terms and Conditions modal to SuperCharge."
- **Must** add it as `Modal` → `Type=Terms and conditions`, put its base part under *_Unpublished base components*, and show its states under *Examples in use* with a visible label on each.
- **Must not** create "DS proposal" sections or documentation frames that break the page layout.
- **Must** fill every header layer (no `Typography`, no lorem ipsum).
Origin: the first version used feature sections and unlabelled states. Maurício pointed to the page's existing structure.
