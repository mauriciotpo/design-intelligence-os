---
name: post-release
description: Post-release playbook that closes the dual-track loop. Measures the shipped feature against its hypotheses and KPIs, records learnings, updates the hub, and turns what we learned into new opportunities for the discovery track. Use when a feature has been live for a while or a measurement window ends ("post-release analysis", "how did it perform", "resultados da release", "análise pós-lançamento", "o que aprendemos", "shipped last month").
---

# Playbook: post-release

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

**Inputs to ask for once**: the initiative ID, the release date, and the results available (dashboards, exports, research, support tickets, QA notes). The measurement window defaults to the one in the hypotheses.

## Steps
1. **Load the promise.** Read `initiatives/<id>/brief.md` and `discovery/hypotheses.md`: the KPIs, baselines, targets and decision rules we committed to.
2. **Measure.** Get the numbers into files and compute them, comparing before and after with the same definitions. Use `skills/research-study` for qualitative signals (support tickets, interviews, session recordings). Note confounders and confidence.
3. **Verdict per hypothesis.** Use `skills/hypothesis` in Review mode: met, partially met or not met, with evidence.
4. **Learn and update the hub.** Run `skills/release-learning`:
   - write the release record;
   - move To-Be to As-Is;
   - update rules, patterns and the competitive bar (dated);
   - close GAPs.
5. **Feed discovery.** Turn each strong signal (an unmet target, an unexpected behaviour, a new pain) into a new opportunity: a brief in `initiatives/` with track `idea`, linking the evidence. Rank the ideas by impact and confidence.
6. **Update the initiative**: track `released`, the results summary, and links to the release record and the new ideas.

## Output
A results summary (KPI table: baseline → target → actual), learnings, hub updates, new opportunities and the open pull request. Then the work report from `context/standards/work-report.md`, with *Next moment* naming which idea should enter discovery first.
