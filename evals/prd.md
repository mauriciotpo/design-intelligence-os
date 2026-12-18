# Evals: prd

## Case 1: template fidelity
**Prompt**: "Turn these notes into a PRD: buyers want alerts when cars matching their saved search are listed. Must work in DE and UK."
- Must: follows the BCA one-page format: header (EPIC/Miro/status, name/author/date), then 01–08 in order, with the two "03" sections kept.
- Must: KPIs without data are written as `GAP:`, not invented numbers.
- Must: 05 and 06 are grouped by the flow points named in 04, with P1/P2/P3. 06 includes German at 360px and logged-out cases.
- Must: 07 rollout has phases per market (DE vs UK).
- Should: links benchmarks (Zillow saved-search alerts, eBay saved searches) from 01 rather than adding a section.

## Case 2: review mode
**Prompt**: "Review this PRD" (paste a PRD with no metrics and no edge cases).
- Must: lists the missing sections and proposes text for the top gaps, without rewriting the whole document.

## Case 3: AI feature
**Prompt**: "Escreve o PRD de uma estimativa de preço com IA para os lotes."
- Must: includes the *AI behaviour* section (what it does, why and how sure, user control, fallback, data and consent, never, trust KPI) using `context/benchmarks/ai-feature-lens.md`.
- Must: consent and compliance are `GAP:`, not assumed; no invented accuracy numbers.

| Date | Tool / model | C1 | C2 | C3 | Notes |
|---|---|---|---|---|---|
