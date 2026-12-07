---
name: kickoff
description: Playbook for the start of a new BCA feature or design problem. Gathers what we already know, benchmarks the problem against Apple/Uber, Amazon/eBay/Zillow and AUTO1 in parallel, frames the problem, drafts the PRD skeleton and lists the decisions to make. Use when a designer is starting a project ("new feature", "kickoff", "comecei um projeto", "problema novo").
---

# Playbook: kickoff

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

**Inputs to ask for once** (defaults in brackets): the problem in a sentence, the surface and journey [Buyer Web], markets [all current], any notes, PRD or research links, and the deadline.

## Steps
1. **What we know**: follow `skills/product-context` in Answer mode for this journey. List the relevant rules, KPIs, past decisions and GAPs.
2. **Benchmark, in parallel.** Place the problem on the journey stage (Find, Evaluate, Commit, Pay, Collect or After-sale), then dispatch `benchmark-researcher` subagents:
   - one for the pattern bar (the relevant of Amazon, eBay, Zillow);
   - one for the competitive bar (AUTO1, needing user screenshots if behind login);
   - one for the quality bar (Apple, Uber).
   Each follows `skills/benchmark` and returns its table rows. Without subagents, run them in sequence.
3. **Frame the problem**: who, the job, today's pain (with evidence or labelled Hypothesis), the success metric, and constraints from business rules.
4. **Draft the PRD skeleton** with `skills/prd` (sections 1–5 filled, the rest stubbed with GAPs and open questions).
5. **List the decisions to make**, each with 2–3 options. These feed `design-decision` later.

## Output
A kickoff brief: problem framing, a "what we know / don't know" list, a benchmark table across the three bars, the PRD draft, decisions to make, and the next moment ("when you have first designs, say 'check this'").

Offer to save the brief and PRD draft, and to log new knowledge in the hub.

## Work report
When this playbook finishes, end with the **work report** defined in `context/standards/work-report.md`: skills used (BCA and external, including the ones missing), each step with the standard it followed and why, outputs, assumptions, what needs a human, what wasn't done, hub updates and the next moment.
