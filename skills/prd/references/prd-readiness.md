# PRD readiness check (intake of a PO's PRD)

POs' PRDs often arrive incomplete: no flows, vague goals, missing edge cases. Design pulls for completeness, because every gap filled here saves rework later. Score each BCA PRD section with this table.

| Section | Ready to design when… | Typical gaps | What design can propose (marked *Design proposal: confirm with PO*) |
|---|---|---|---|
| Header | Initiative name, author, date; Epic link if the PO has one | No status, no Epic | – |
| 01 Overview | The problem is stated with who has it and why now | A solution described instead of a problem | A problem statement drafted from the solution + journey context |
| 02 Goals & KPIs | At least one measurable KPI with a target, or a verifiable criterion | "Improve UX", no target | KPI candidates with a definition (no invented baselines: `GAP:`) |
| 03 Scope | In and out are explicit | No out of scope | An out-of-scope list from adjacent steps in the journey map |
| 03 Users | Segment and the moment of use | "All users" | Segments from `context/product/users.md` |
| 04 Flow | Flow points named, entry and exit known | **No flow at all** (common) | A flow from the journey page (`context/product/journeys/`) |
| 05 Requirements | Testable, grouped by flow point, P1/P2/P3 | Mixed with solutions, no priority | A regrouping by flow point, with suggested priorities |
| 06 Edge cases | The categories that apply are covered | Missing (common) | The checklist: loading, empty, error (API vs network), logged out, concurrency (outbid, sold, ended), permissions/limits, markets, German at 360px, accessibility |
| 07 Rollout | Phases by market or goal | Missing | Phases matching the markets in the initiative brief |
| 08 Open questions | Owners assigned | – | Every question from this check that the PO must answer |
| AI behaviour (AI features only) | What it does, the fallback, data/consent and a trust KPI are stated | Missing entirely, "the AI will figure it out", no fallback | A draft from `context/benchmarks/ai-feature-lens.md`; consent and compliance stay `GAP:` |

**Scores**:
- ✅ **Ready**: design can proceed.
- 🟡 **Partial**: design can proceed with labelled assumptions.
- 🔴 **Blocking**: designing now would be guessing.

**Blocking by default**: no problem statement, no flow and no requirements at the same time, or a business rule the design depends on that nobody can confirm (for example, who can bid, or the fees shown).

## Questions format (to the designer)
Group the questions: 🔴 must answer before designing · 🟡 should answer soon · ⚪ nice to know. Each question states **why it matters for the design** and offers a **default** the designer can accept ("If no answer: we show fees in the breakdown only, as on the sale catalog").

## Message to the PO (when the designer wants to send it)
A short, paste-ready message:
- what is missing, by section;
- the questions;
- what design will assume by when, if there is no answer.

It is written for Monday or chat. Never send it without a yes.
