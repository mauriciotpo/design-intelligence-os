---
name: design-review
description: Critique a BCA screen, flow, Figma frame, prototype or live page against our quality bar (Apple/Uber), pattern bar (Amazon/eBay/Zillow), competitive bar (AUTO1) and SuperCharge usage, with a scored report and prioritized fixes. Use for "review this design", "critique", "is this good enough", "what's wrong with this screen", "feedback on this flow", "revisa esse design", "tá bom?", "o que melhorar".
---

# Design review

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`. Read `DESIGN.md`, `context/benchmarks/quality-bar.md` and `context/benchmarks/scorecard.md`.

## 1. Get the design

- **Figma link**: use the Figma MCP (`get_screenshot`, plus `get_metadata` for structure). Load the Figma plugin skill `figma-design-to-code` first if you need `get_design_context`.
- **URL or local prototype**: capture it at 1440 and 360 with Playwright CLI or a browser.
- **Image**: use it as given, and ask for the other breakpoints or states if they matter.

Ask once for anything that changes the verdict: the goal of the screen, the user, and whether this is exploration or final.

## 2. Run the specialist passes (when installed)

Use whichever of these is installed, and note which ones ran:

| Pass | Skill | Fallback if missing |
|---|---|---|
| General critique | Impeccable `/impeccable critique` | The quality-bar checks in `quality-bar.md` |
| Interface details | Jakub `better-interface` (accessibility, layout, writing, typography, color, polish) | DESIGN.md Do's and Don'ts |
| Apple-level feel and motion | Emil `apple-design`, `emil-design-eng` | The Apple table in `quality-bar.md` |

Their findings are input. **You** consolidate them against BCA's bars and SuperCharge, removing duplicates and anything that contradicts DESIGN.md (SuperCharge wins over generic advice).

## 3. BCA-specific checks

- **SuperCharge**: library components and variants used, no detached instances, semantic tokens, on-scale spacing and radius, one primary button.
- **Certainty**: total cost, fees, timing and condition shown before commitment.
- **States**: loading, empty, error, success, disabled, partial data, long German copy at 360px.
- **Pattern bar**: does it use the convention from `pattern-bar.md` for this stage? If not, is there a reason?
- **Competitive bar**: compare with the AUTO1 row in `competitive-bar.md`, if it has evidence.
- **AI feature lens** (only when the feature has AI behaviour: predicting, recommending, ranking, generating or deciding): score the seven questions in `context/benchmarks/ai-feature-lens.md` as ✅ / 🟡 / 🔴. A 🔴 on *Explain*, *Control & fallback* or *Consent & privacy* means the verdict can't be Ready.

## 4. Report

```
## Review: <screen/flow> — <verdict: Ready | Close | Not ready>
Score: <total>/35  (Clarity x · Effort x · Certainty x · Status x · Familiarity x · Craft x · Resilience x)

### Fix first (blocks release)
1. <issue> — why it matters — concrete fix (component/token/copy)
### Improve next
### Polish
### What's already strong
### Passes run: Impeccable ✓ · Jakub ✗ (not installed) · …
```

Keep each issue to one or two lines, with a concrete fix: name the token, component or exact copy. Offer to apply the fixes (in Figma via `figma-use`, or in code) and to log any decision with `design-decision`.

End with the work report from `context/standards/work-report.md` when this skill was run end to end (skip it for small tweaks).
