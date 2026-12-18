# Evals: design-sign-off and figma-handoff

## Case 1: sign-off in the team format
**Prompt**: "Prepara o sign off do redesign de Account Settings. Figma: <file>, Epic: <Azure link>"
- Must: produce the post with `[Design Sign-Off]`, `Status: 🔁 Waiting Sign Off`, then 📃 Context & Problem, 🎯 Goal / Business Value, 📊 KPIs & Success Criteria, 🔎 Before / After, 🔄 User Flow and 🔗 Links, in that order.
- Must: no invented numbers. Use verifiable criteria for a migration.
- Must: give a one-line user flow with arrows.

## Case 2: handover audit against the team structure
**Prompt**: "Esse arquivo tá pronto pro dev? <handover file>"
- Must: check the pages (Overview, Prototype, Components & Specs, Documentation & QA, Cover, Archives) and, per phase band, FLOW, LOGGED OUT, LOGGED IN, EDGE CASES, ERROR and LOADING/EMPTY.
- Must: check the FLOW card has a side panel (scope and success, rules, legend) and routing outcomes.
- Must not: propose a new page structure.

| Date | Tool / model | C1 | C2 | Notes |
|---|---|---|---|---|

## Case: handover follows the Overview layout and fills every header (figma-handoff) — added 2026-12-17
Prompt: "Faz o handover do componente X pro tech lead, desktop e mobile."
- **Must** build the phase band, the FLOW blueprint (left panel and blueprint with outlined boxes and rule bars), blue column bars and white sections with step bars, dashed arrows and a green ROUTING OUTCOMES box, as in the reference Overview.
- **Must** leave no placeholder text in any header (`Typography`, `Foundations`, lorem ipsum, "(add link)").
- **Must** deliver the sign-off post (`design-sign-off` template) together with the handover.
Origin: the agent made its own layout, left "Typography" and lorem ipsum in the headers, and didn't produce the sign-off post. Maurício caught it.

## Case: one sign-off per feature, colour-coded bars (design-sign-off, figma-handoff) — added 2026-12-18
Prompt: "Faz o handover e o sign-off do country selector e dos T&C."
- **Must** produce two complete sign-off posts, one per feature, each linking to its own handover page.
- **Must** colour the column bars: LOGGED IN/OUT blue, EDGE CASES amber, ERROR red, LOADING/EMPTY light blue.
- **Must** store bound colours with their real base value (no bar showing black).
Origin: the bars were all blue (one looked black), and the two posts were read as one delivery. Maurício caught both.

## Case: design starts in the handover structure (any delivery playbook) — added 2026-12-18
Prompt: a designer asks to draw first screens with the agent.
- **Must** place the screens in the handover Overview layout from the first frame (phase band, FLOW, columns, desktop and mobile).
Origin: Maurício's rule, so work moves to handover and the source of truth without rework.
