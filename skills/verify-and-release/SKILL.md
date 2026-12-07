---
name: verify-and-release
description: Playbook for when a BCA feature is built: QA the build against the Figma handoff (visual, states, accessibility, German at 360px) in a bounded fix loop, then after release record learnings and update the hub. Use when a designer says "it's on staging", "dev finished", "check the build", "vamos lançar", "subiu em staging", "lançou", "shipped".
---

# Playbook: verify and release

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

**Inputs to ask for once**: the staging or preview URL, the Figma handoff page, the flows to cover [all in the handoff States matrix], and whether the feature has already shipped [no].

## Before release
1. **Run in parallel** (subagents if available):
   - `qa-inspector` runs `skills/design-qa` for each flow at 1440, 768 and 360.
   - `accessibility-auditor` runs a keyboard and screen-reader pass, plus axe if available.
2. **Consolidate** into one ticket-ready list (Blocker, Major, Minor) with screenshot pairs.
3. **Loop**: once fixes are deployed, re-run only the failed checks, up to 3 rounds. Report what remains honestly, including what was not tested.

## After release (when the user says it shipped)
4. Run `skills/release-learning`: write the release record, move To-Be to As-Is, update rules, patterns and the competitive bar, and close GAPs.
5. Offer to open the hub pull request.

## Output
QA verdict (Pass / Pass with minors / Fail) with coverage, then, after shipping, the release record and the list of updated knowledge pages.

## Work report
When this playbook finishes, end with the **work report** defined in `context/standards/work-report.md`: skills used (BCA and external, including the ones missing), each step with the standard it followed and why, outputs, assumptions, what needs a human, what wasn't done, hub updates and the next moment.
