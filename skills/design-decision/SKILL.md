---
name: design-decision
description: Help the team decide between design or product options and record the decision. Use when someone says "which option is better", "help us decide", "A or B", "we keep debating…", "record this decision", "qual é melhor", "me ajuda a decidir", "registra essa decisão", or when a review or benchmark ends with a choice to make.
---

# Design decision

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

## Steps

1. **Check history first.** Search `context/decisions/` for an existing decision on this topic. If one exists, show it and ask whether we are revisiting it (that needs new evidence) or applying it.
2. **State the decision to make** in one sentence, plus the constraints: business rules, markets, deadlines, SuperCharge availability.
3. **List the options** (2–4). If the user brings only one, add the obvious alternative and the "do nothing / keep As-Is" option.
4. **Run the three bars** for each option, using `context/benchmarks/` and the `benchmark` skill if evidence is missing:
   - Pattern bar: does it use conventions buyers know?
   - Competitive bar: does it reach or beat AUTO1?
   - Quality bar: how close is it to Apple/Uber clarity and certainty?
5. **Score each option** with `context/benchmarks/scorecard.md`, giving a reason per score. Flag any dimension scored 1.
6. **Recommend** one option. Say what would change your mind and what to measure after release.
7. **Record it.** Once the user confirms the choice (or asks you to), write `context/decisions/NNNN-<slug>.md` from `_template.md` (next free number) and add it to the index table in `context/decisions/README.md`. Status is `Proposed` until a decider is named, then `Accepted`.
8. If the decision creates a reusable solution, propose a pattern page in `context/design/patterns/`.

## Output in chat

Lead with the recommendation, then the comparison table, then the risks. Keep it to one screen. Detail goes in the record.

## Rules
- Data and research beat opinion. Opinion beats nothing, but label it.
- Never decide business rules. Surface them as questions for the product owner.

End with the work report from `context/standards/work-report.md` when this skill was run end to end (skip it for small tweaks).
