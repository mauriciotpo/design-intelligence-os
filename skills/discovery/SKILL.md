---
name: discovery
description: Discovery-track playbook (dual-track agile) for a BCA opportunity. Frames the problem, plans and runs research (desk, data, competitors, users), benchmarks in parallel across Apple/Uber, Amazon/eBay/Zillow and AUTO1, synthesises the findings, writes time-boxed hypotheses with KPIs and decision rules, and prepares the go/no-go for delivery. Use when a designer starts or continues discovery ("new opportunity", "research this", "competitor analysis", "estudo", "hipótese", "comecei um projeto", "discovery").
---

# Playbook: discovery track

Discovery is where we innovate **and decide**. It ends with evidence-backed hypotheses and a clear decision: move to delivery, iterate, or stop.

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

**Inputs to ask for once** (defaults in brackets): the opportunity in one sentence, the surface and journey [Buyer Web], markets [current], the deadline for the decision [6 weeks], existing notes, data or research, and the initiative ID if one exists [create one].

## Steps

1. **Open the initiative.** Create `initiatives/<id>/brief.md` from `initiatives/_template/brief.md`, with track `discovery`, or open the existing one. Every file from this playbook goes into `initiatives/<id>/discovery/`.

2. **What we know.** Use `skills/product-context` in Answer mode. List the rules, KPIs and baselines, past decisions, and earlier initiatives on the same journey. Write the GAPs that matter for this opportunity.

3. **Research, in parallel** (subagents if available, otherwise sequentially):
   - Run `benchmark-researcher` ×3, one per bar (pattern, competitive, quality), following `skills/benchmark`. Output goes to `discovery/benchmark.md`.
   - Run `skills/research-study` for the studies the question needs (desk research, data analysis, competitor teardown, interviews or usability plan). Output goes to `discovery/research.md`.

4. **Synthesise** in `discovery/synthesis.md`:
   - insights, each linked to its evidence;
   - opportunity areas;
   - what surprised us;
   - what is still unknown.

5. **Hypotheses.** Use `skills/hypothesis` (Create mode) to write 1–3 hypotheses in `discovery/hypotheses.md`. Each has a KPI, baseline, target, time-box, test method and decision rule. Put the earliest decision date in the brief.

6. **Test plan.** For each hypothesis, choose the cheapest credible test: prototype test, fake door, concierge, A/B, interviews, or data back-test. Note what the test needs from design, data and engineering.

7. **Decision gate** (when the evidence is in, or the deadline arrives): run `skills/hypothesis` in Review mode, then record the outcome with `skills/design-decision`:
   - **Persevere** → set the brief track to `delivery`. Draft the PRD with `skills/prd`, linking the hypotheses as the success criteria. The next moment is `design-check` / `ship-to-dev`.
   - **Pivot** → write new hypotheses.
   - **Stop** → set the track to `stopped` and keep the learnings. Stopped work is valuable knowledge.

## Work report
End every discovery session with the work report in `context/standards/work-report.md`. Under *Next moment*, name the next decision date.
