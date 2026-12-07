---
name: release-learning
description: Close a release by recording what shipped and what was learned, and update BCA's shared product and design context so the next project starts smarter. Use when a feature ships or a project ends, for "write the release learnings", "retro", "what did we learn", "update the context after release", "fecha a release", "o que aprendemos", "atualiza o hub".
---

# Release learning

This skill is usually run inside the `post-release` playbook, which adds the KPI analysis and feeds new ideas back to discovery.

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`. Use the template at `releases/_template.md`.

## Steps
1. **Collect**: the PRD, Figma handoff, release notes or PR, QA report, early metrics, support feedback and the decisions made during the project (`context/decisions/`).
2. **Write** `releases/YYYY-MM-<feature>.md` from the template.
   - *What shipped* is now As-Is. Be precise about the rules and copy.
   - *What we learned* is evidence only. Expectations go under *Hypothesis*, each with a measurement date and owner.
3. **Propagate.** This is the step that makes the hub smarter.
   - Update the journey page in `context/product/journeys/` from To-Be to As-Is.
   - Add new or changed rules to `business-rules.md`, and new terms to the glossary.
   - If a solution was reused or should be, create or refresh a pattern in `context/design/patterns/`.
   - If DESIGN.md guidance changed (new component usage, new rule), update it.
   - Refresh the BCA row in `context/benchmarks/competitive-bar.md` with dated screenshots.
   - Close any `GAP:` lines this release answered.
4. **Improve the system.** If a skill produced poor output during the project, add the case to `evals/<skill>.md` and propose the fix to the skill.
5. **Open one pull request** with all of these changes. In the PR body, list each context page touched and why. Explicitly state "PRODUCT.md unchanged because…" when that is the case.

## Rules
- Release records are append-only. Corrections go in a new record that links the old one.
- No personal data, and no unreleased financial figures without approval.

End with the work report from `context/standards/work-report.md` when this skill was run end to end (skip it for small tweaks).
