# AI feature lens

Use this lens **only when a feature has AI behaviour in BCA's product**, meaning the system predicts, recommends, ranks, generates or decides something for a buyer or seller. Examples: a price estimate, recommended lots, smart search, an auto-written description, fraud flags. When it applies, it sits on top of the three bars and the scorecard.

Inspired by the AX Framework by Marta Fernandez ([axframework.portoux.com](https://axframework.portoux.com/framework)). Its seven pillars are rewritten here as questions for BCA. The framework is practitioner guidance, not a tested method, so treat these questions as a checklist, not as proof.

## The questions

| # | Area | Ask | A good answer at BCA looks like… |
|---|---|---|---|
| 1 | **Context** | What task is the person doing when the AI helps, and what do they already know? | The AI appears at a real decision point in the journey (`context/product/journeys/`), not as a separate "AI" corner. |
| 2 | **Explain** | Can the person see why the AI suggested this, and how sure it is? | A short reason ("based on 34 similar sales in DE, last 90 days") and a plain confidence signal. Never a bare number. |
| 3 | **Correct & feedback** | Can they say "this is wrong" and does that change anything? | A visible correction or feedback action, and the change it causes is stated. |
| 4 | **Control & fallback** | Can they ignore, undo, switch it off, or reach a person? What happens when the AI fails or has no answer? | The manual path always works. When the AI is down or unsure, the screen degrades gracefully (designed states, not errors). |
| 5 | **Consent & privacy** | What data does it use? Did the person agree? Does it use only what it needs? | Data sources are named, consent where required, no personal data beyond the task. Legal/compliance confirmed: `GAP:` until then. |
| 6 | **Fairness & limits** | Could it treat some buyers, sellers or markets worse? What must it never do? | Known limits are written down ("never sets the final price", "never hides fees"), and checked per market. |
| 7 | **Trust over time** | How will we know people trust it and it helps? | A trust or adoption KPI next to the business KPI: acceptance rate, correction rate, overrides, recovery after errors. |

## How the skills use it
- **PRD** (`skills/prd`): an AI feature gets the extra section *AI behaviour*, required. The business analyst scores it in the readiness check.
- **Design review** (`skills/design-review`): the design lead scores the seven questions as ✅ / 🟡 / 🔴, and any 🔴 on questions 2, 4 or 5 blocks "Ready".
- **Hypotheses and post-release**: the trust KPI from question 7 is measured next to the business KPI.
