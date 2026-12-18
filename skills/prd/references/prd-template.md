# BCA PRD template

This mirrors the team's one-page PRD (source: the example PRD shared by the design lead on 2026-12-07). **Keep the numbering, section names and order exactly.** People scan PRDs by position. Keep it to one page where possible: bullets, not paragraphs.

```markdown
# Product Requirements Document
[EPIC link](<from the PO>) | [Miro link](<miro>)                    Initiative status: Draft | In review | **Signed off**

| Initiative name | Author | Date created |
|---|---|---|
| <name> (initiatives/<id>) | <name> | YYYY-MM-DD |

## 01 Overview
**Problem statement & vision**
<2–4 lines: the problem, who has it, why now, and what good looks like. Link the discovery synthesis.>

## 02 Goals & success metrics
| Key goals | Success metrics (KPIs) | Target |
|---|---|---|
| • <goal> | <metric: definition, source> | <target + time window> |
| • <goal> | <metric> | <target> |

## 03 Scope
| ● In scope | ● Out of scope |
|---|---|
| • … | • … |

## 03 Users
| For who | When the feature is used |
|---|---|
| • <segment> | <moment or trigger in their work> |

## 04 Main user flow & important edge cases
`Login` → `Search` → `Bid` → …   (one chip per flow point; mark ⚠️ where the important edge cases sit)
Figma: <flow link>

## 05 Requirements
### <User flow point / page>
- **P1** – <must have>
- **P2** – <should have>
- **P3** – <could have>
### <User flow point / page>
- **P1** – …

## 06 Edge cases
### <User flow point / page>
- **P1** – <edge case → expected behaviour>
- **P2** – …
- **P3** – …

## 07 Rollout strategy
Incremental delivery phases for a safe market deployment.
**Phase 1** <market / goal> ➡️ **Phase 2** <market / goal> ➡️ **Phase 3** <market / goal>

## 08 Open questions / risks
- ⚠️ <question or risk> (owner, due date)

## AI behaviour (only for features with AI)
- **What the AI does**: <predicts / recommends / ranks / generates / decides> <what>, at <flow point>
- **Why it says so**: <the reason shown to the user> · **How sure**: <confidence signal>
- **User control**: <correct / undo / switch off / reach a person>
- **When it fails or doesn't know**: <fallback state>
- **Data and consent**: <sources; consent needed? GAP: compliance check>
- **Never**: <limits it must not cross>
- **Trust KPI**: <acceptance / correction / override rate, target>
```

## How to fill it well (agent guidance, not printed)
- **AI behaviour** is required only when the feature has AI behaviour; otherwise leave it out. Use the questions in `context/benchmarks/ai-feature-lens.md`.
- **Section numbering** follows the original, including the two "03" sections (Scope and Users). Don't renumber them.
- **P1 / P2 / P3** = must / should / could for that flow point. Assumption: confirm with the team the first time.
- **Requirements and edge cases are grouped by flow point**, using the same names as the chips in 04 and the journey pages in `context/product/journeys/`.
- **06 Edge cases must cover**, per flow point where relevant:
  - loading, empty and error;
  - logged out;
  - concurrency (outbid, sold, sale ended, lot withdrawn);
  - limits (credit, permissions);
  - market differences;
  - long German copy at 360px;
  - accessibility.
  Only the relevant ones get written down, but you must think through all of them.
- **02 targets** come from `initiatives/<id>/discovery/hypotheses.md` when the initiative went through discovery. Unknown values are written `GAP:`, never invented.
- **07 rollout**: one phase per market or goal, matching the `markets` field of the initiative brief.
- Benchmarks, hypotheses and research don't get sections of their own: link them from 01 (and from 02 for the hypotheses).
