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
