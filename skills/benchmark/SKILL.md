---
name: benchmark
description: Compare a BCA screen, flow or problem against our three bars (quality bar Apple/Uber, pattern bar Amazon/eBay/Zillow, competitive bar AUTO1), and capture dated reference evidence. Use when someone asks "how do others do this", "what would Apple/Uber do", "compare with AUTO1", "benchmark", "referências", "como o Amazon/eBay/Zillow faz", "o que o concorrente faz", or before designing a new flow.
---

# Benchmark

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`. Read `context/benchmarks/README.md` first. It defines the three bars and the journey stages.

## Steps

1. **Frame the problem** in one line and place it on the journey: Find, Evaluate, Commit, Pay, Collect or After-sale. Ask only if it's genuinely unclear.
2. **Collect what we already know.** Read the matching rows in `pattern-bar.md` and `competitive-bar.md`, plus any files in `context/benchmarks/evidence/` for that stage.
3. **Fill the evidence gaps.**
   - Public flows (Amazon, eBay, Zillow, Apple, Uber): use the Mobbin MCP if connected. Otherwise use a browser or Playwright CLI to capture public pages. Save the files to `evidence/<company>/<stage>/YYYY-MM-<slug>.png`, each with a short `.md` note (what, why it matters, source URL, date).
   - AUTO1 and our own product behind login: ask the designer for screenshots (they can drop them in `context/inbox/`). Never ask for or use credentials.
   - If you can't capture something, say so and mark the claim `Unverified`.
4. **Write the comparison** with [this structure](#output). Recommend conventions to borrow, gaps against AUTO1, and quality-bar moves.
5. **Update the knowledge.** Add or refresh rows in `competitive-bar.md` and `pattern-bar.md` with links to the evidence. If this settles a choice, hand over to `design-decision`.

## Output

```
## Benchmark: <problem> (<stage>)
**Recommendation**: 2–3 lines.

| Bar | Reference | What they do (evidence) | What we borrow | What we avoid |
|---|---|---|---|---|
| Pattern | Amazon / eBay / Zillow | … | … | … |
| Competitive | AUTO1 | … | Parity / Behind / Ahead | … |
| Quality | Apple / Uber | … | … | … |

**Implications for SuperCharge**: components to use, DS gaps.
**Open questions**: …
```

## Rules
- Borrow conventions, never visual identity. Rebuild with SuperCharge.
- Every claim about a competitor links a dated capture, or is marked `Unverified`.
- Respect site terms. Capture only what a normal logged-in user can see, blur personal data, and never scrape at volume.

End with the work report from `context/standards/work-report.md` when this skill was run end to end (skip it for small tweaks).
