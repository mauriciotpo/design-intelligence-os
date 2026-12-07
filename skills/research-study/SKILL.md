---
name: research-study
description: Plan, run and synthesise a discovery study for BCA: desk research, competitor teardown, data analysis, interview or usability study plans, and synthesis of existing research. Produces files in the initiative's discovery folder. Use for "research this", "competitor analysis", "análise de concorrente", "estudo", "plano de entrevista", "sintetiza essa pesquisa", "analyse this data".
---

# Research study

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

Output goes to `initiatives/<id>/discovery/research.md`. If there is no initiative, create one with `discovery`, or put it in `context/inbox/` for a one-off.

## 1. Pick the study type
| Question type | Study | Typical output |
|---|---|---|
| "What exists / what do others do?" | Desk research, competitor teardown (run `skills/benchmark` for UI flows) | Comparison table with dated evidence |
| "What is happening?" | Data analysis (funnels, drop-offs, segments) | Charts and the numbers that answer the question, with sources |
| "Why does it happen?" | Interviews, contextual inquiry | Interview guide, recruit criteria, then synthesis |
| "Can people do it?" | Usability test (moderated or unmoderated) | Tasks, success criteria, then findings by severity |
| "What do we already know?" | Synthesis of existing research | Themes, quotes (anonymised), confidence |

If the Anthropic `design` plugin skills `user-research` or `research-synthesis` are installed, use them for interview guides and synthesis, and keep the output format below.

## 2. Plan before running
Write the research question, the decision it informs (link the hypothesis or decision), the method, the sample or sources, the timeline, and what would change our mind.

## 3. Run or synthesise
- **Data**: get the numbers into files and compute them. Never estimate in prose. Give the source and date for every figure.
- **Competitors**: capture dated evidence into `context/benchmarks/evidence/`.
- **People**: no personal data in the repository. Anonymise quotes. Raw notes stay in the approved research tool.

## 4. Synthesis format
```markdown
## Study: <question> (<method>, <dates>, n=<sample>)
**Answer in one line**: …
| Insight | Evidence | Confidence | Implication |
|---|---|---|---|
**Surprises** · **Still unknown** · **Feeds hypotheses**: H1, H2…
```

End with the work report in `context/standards/work-report.md` when this skill was run end to end (skip it for small tweaks).
