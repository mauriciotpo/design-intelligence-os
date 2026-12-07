---
name: verify-and-release
description: Playbook for when a BCA feature is built: QA the build against the Figma handoff (visual, states, accessibility, German at 360px) in a bounded fix loop, then mark the initiative as released and hand over to the post-release playbook. Use when a designer says "it's on staging", "dev finished", "check the build", "vamos lançar", "subiu em staging", "lançou", "shipped".
---

# Playbook: verify and release

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

**Inputs to ask for once**: the staging or preview URL, the Figma handover file, the flows to cover [all Overview columns of the handover file], and whether the feature has already shipped [no].

## Before release
1. **Run in parallel** (subagents if available):
   - `qa-inspector` runs `skills/design-qa` for each flow at 1440, 768 and 360.
   - `accessibility-auditor` runs a keyboard and screen-reader pass, plus axe if available.
2. **Consolidate** into one ticket-ready list (Blocker, Major, Minor) with screenshot pairs.
3. **Loop**: once fixes are deployed, re-run only the failed checks, up to 3 rounds. Report what remains honestly, including what was not tested.

## After release (when the user says it shipped)
4. Set `track: released` and the real `release` date in `initiatives/<id>/brief.md`. If the website timeline app is used, flip the feature to `released` there too (see `initiatives/README.md`).
5. Run `skills/sot-update` with change **GO LIVE** (live screenshots replace the design frames in the quarter page, through the owner's review).
6. Write a short As-Is note now, using `skills/release-learning` steps 1–3. The full analysis comes later, at the end of the measurement window, with `post-release`. Tell the user the date it is due.

## Output
QA verdict (Pass / Pass with minors / Fail) with coverage, then, after shipping, the updated initiative and the post-release due date.

## Work report
When this playbook finishes, end with the **work report** defined in `context/standards/work-report.md`: skills used (BCA and external, including the ones missing), each step with the standard it followed and why, outputs, assumptions, what needs a human, what wasn't done, hub updates and the next moment.
