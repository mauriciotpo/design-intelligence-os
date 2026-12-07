---
name: design-qa
description: Verify that a built UI, staging page or prototype matches the approved design and BCA quality standards (visual match, states, SuperCharge tokens, accessibility, responsiveness, copy, German at 360px), iterating until checks pass. Use for "design QA", "check the build against Figma", "is the implementation right", "QA this page before release", "confere a implementação", "faz o QA de design".
---

# Design QA

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`. The checklist is [references/qa-checklist.md](references/qa-checklist.md).

## Inputs (ask once if missing)
- What to test: a URL (staging or local), branch or prototype.
- The source of truth: the feature's Figma handover file (`<Feature> | Source of truth (Q<n>)`), with its Overview columns and Prototype. Without one, use the frames the designer points to and note it.
- The flows and states to cover, taken from the Overview columns (LOGGED IN, EDGE CASES, ERROR, LOADING/EMPTY).
- Never type real credentials. If login is needed, the user signs in in the browser, or you use test accounts on test environments only.

## Loop (bounded: maximum 3 rounds)
1. **Capture** each screen and state at 1440, 768 and 360 with Playwright CLI (`playwright-cli`) or the available browser. Capture the matching Figma frames with `get_screenshot`.
2. **Check** every item in the checklist. Use these where installed:
   - Jakub `better-accessibility` for keyboard, focus and ARIA (WCAG 2.2).
   - axe via Playwright for automated accessibility checks.
   - Impeccable `/impeccable audit` for production-quality issues.
3. **Classify** each finding: **Blocker** (wrong behaviour, an accessibility failure, a missing state, a broken layout), **Major** (visible mismatch, wrong token or component) or **Minor** (polish).
4. **Fix or hand over.**
   - If you may change the code (the user said so, and it is their branch), fix the Blockers and Majors, then go back to step 1.
   - Otherwise, write the findings as ticket-ready items (screenshot pair, expected vs actual, token or component, file or line if known).
5. Stop when no Blockers or Majors remain, or after 3 rounds. Report honestly what remains.

## Record in Figma (after a yes)
Add a section dated today on the handover file's **QA – to be done** page: **Print screen** (build captures) on the left, **Designs** (matching frames) on the right, with one @devs note per finding. This mirrors the team's existing QA page.

## Report
```
## Design QA: <feature> @ <build/URL> — <Pass | Pass with minors | Fail>
| # | Severity | Screen / state / breakpoint | Expected (Figma) | Actual | Fix |
Coverage: states tested x/y · breakpoints · keyboard ✓/✗ · axe ✓/✗ · German 360 ✓/✗
Not tested (and why): …
```

Say plainly what was not tested. A QA report that hides gaps is worse than none.

End with the work report from `context/standards/work-report.md` when this skill was run end to end (skip it for small tweaks).
