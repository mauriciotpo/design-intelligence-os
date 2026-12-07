---
name: design-check
description: Playbook for checking whether a BCA design (Figma frames, flow or prototype) is good enough. Runs quality critique, accessibility and benchmark-bar checks in parallel and returns one scored, prioritised fix list plus the decisions to make. Use when a designer asks "is this ready?", "feedback on this", "check my design", "tá pronto?", "terminei o layout", "revisa o fluxo".
---

# Playbook: design check

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

**Inputs to ask for once**: the Figma link (or images), what the screen or flow must achieve, and whether this is exploration or a final candidate [final candidate].

## Steps
1. **Run in parallel** (subagents if available, otherwise sequentially):
   - `design-critic`: follows `skills/design-review` and returns the scored report (7 dimensions, 35 points).
   - `accessibility-auditor`: checks contrast, target sizes, labels, focus order, states and German at 360px. Uses Jakub `better-accessibility` if installed.
   - `benchmark-researcher`: **only if** `context/benchmarks/` has no evidence for this journey stage.
2. **Consolidate** into one report: verdict, score, Fix first / Improve next / Polish. Remove duplicates. SuperCharge and BCA rules win over generic advice.
3. **Decisions**: if the critique reveals real trade-offs (not mistakes), frame them with `skills/design-decision` and ask the designer to choose. Record each choice made.
4. **Review meeting.** If a design review meeting is coming up, prepare a one-page pre-read: what changed since the last review, the score, the decisions needed (with options), and open questions. Afterwards, log the meeting's outcome as decisions and fixes.
5. **Offer to fix**: apply the fixes in Figma (with the Figma plugin's `figma-use`, after a yes), or leave them as a checklist.

## Output
```
## Design check: <flow> — Ready | Close | Not ready  (score x/35)
Fix first … · Improve next … · Polish …
Accessibility: pass/fail per item
Decisions needed: …
Next moment: the next review meeting, or the sign-off when the director's feedback is resolved ("vou entregar pro dev").
```

## Work report
When this playbook finishes, end with the **work report** defined in `context/standards/work-report.md`: skills used (BCA and external, including the ones missing), each step with the standard it followed and why, outputs, assumptions, what needs a human, what wasn't done, hub updates and the next moment.
