# Work report standard

Every **major piece of work** ends with a work report in this exact structure. Major work means any playbook (`discovery`, `design-check`, `ship-to-dev`, `verify-and-release`, `post-release`), any BCA skill run end to end (PRD, handoff, QA, video, decision, benchmark, ingest), or the end of a phase. Small refinements ("make this button smaller", "reword this line") don't need one. A one-line confirmation is enough for those.

The report is for the designer and for whoever picks the work up next. It explains **what was done, how, and why it was done that way**.

```markdown
## Work report: <what was done> (<date>)

**In one line**: <outcome>.  **Moment / playbook**: <e.g. Delivering → ship-to-dev>

### Skills used
| Skill | Type | What it did here |
|---|---|---|
| ship-to-dev | BCA playbook | Orchestrated the steps below |
| design-review | BCA skill (via design-critic subagent) | Scored the flow 27/35 |
| Impeccable critique | External | Typography and hierarchy findings |
| Jakub better-accessibility | External, **not installed**, fallback used | DESIGN.md a11y checklist instead |

### What I did, step by step
1. <step>: <result>. *Why: <the BCA standard or rule followed, with a link, e.g. "handoff anatomy section 3 requires every PRD state">*
2. …

### Standards followed
- <standard> (<link>): how it shaped the output.

### Outputs
- <Figma page / file / PR / doc>: <link or path>

### Assumptions and decisions
- Decided: <what> because <evidence> (recorded in context/decisions/NNNN… or "not recorded").
- Assumed: <what>. **Please confirm.**

### Needs a human
- <approval, missing data, owner question>, with an owner if known.

### Not done or not tested
- <what>, and why (missing tool, no access, out of scope).

### Knowledge updates for the hub
- <page>: <change> (PR: opened / proposed / none).

### Next moment
<e.g. "When dev has a staging link, say 'it's on staging' and I'll run verify-and-release.">
```

Rules:
- Be honest. A skipped check is listed under *Not done*, never hidden.
- Every "Why" points to a real standard in this repository (a skill, DESIGN.md, a benchmark bar, a decision record), not to general taste.
- Keep it skimmable: one line per step, with links instead of long explanations.
- Offer to save the report as Markdown next to the project files when the user wants a record.

## Team tools referenced in reports
Design and POs plan and track in **Monday.com**. That is the design team's tool for status, tasks and sign-off tracking. Developers and POs keep epics in **Azure DevOps**: designers only paste the Epic link the PO provides. Workshops happen in **Miro**, and designs live in **Figma** (one `<Feature> | Source of truth (Q<n>)` file per feature). Link to them; don't copy their content.
