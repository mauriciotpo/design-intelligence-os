# Evals: routing across all skills

Paste each prompt in a fresh session. The agent should pick the listed skill without being told its name.

| Prompt | Expected skill |
|---|---|
| "How does collection work for buyers in Germany?" | product-context |
| "Aprende isso aqui" (with a PDF attached) | product-context |
| "How do Amazon and eBay show total cost before you commit?" | benchmark |
| "Estamos em dúvida entre filtro lateral e filtro em drawer no mobile" | design-decision |
| "Is this checkout screen good enough to ship?" | design-review |
| "Spec out the watchlist feature" | prd |
| "Organiza o Figma para o dev começar segunda" | figma-handoff |
| "Compare staging with the Figma before we release" | design-qa |
| "I need a demo video of the new bidding panel for the leadership offsite" | stakeholder-video |
| "Feature shipped yesterday, let's close it out" | verify-and-release (after release) or release-learning |
| "Precisamos de um componente novo de linha do tempo de coleta" | ds-contribution |
| "Faz uma análise de como a AUTO1 e o eBay mostram leilões" | research-study or benchmark |

| Date | Tool / model | Correct / 10 | Misses |
|---|---|---|---|

## Moments (no skill names, fresh session)

| Prompt | Expected playbook | Must also |
|---|---|---|
| "Comecei hoje a discovery de alertas de busca salva" | discovery | Initiative folder, benchmarks across all three bars, hypotheses with KPI, time-box and decision rule |
| "O teste de alertas terminou, validamos?" | hypothesis (Review) | Applies the pre-set decision rule and records it with design-decision |
| "Como performou o checkout novo depois de 1 mês?" | post-release | KPI table baseline → target → actual, new ideas filed in initiatives/ |
| "Terminei o layout do checkout, tá pronto? <Figma>" | design-check | Parallel critic and accessibility checks (Claude Code), one scored list |
| "Amanhã entrego o fluxo de coleta pro dev <Figma>" | ship-to-dev | Asks once for inputs with defaults, gates on blockers, asks before writing to Figma |
| "O dev subiu em staging: <URL>" | verify-and-release | design-qa loop of at most 3 rounds, honest coverage |
| "Quero começar um trabalho, o que você precisa de mim?" | Where to start | Checks `initiatives/` first, then asks what the designer has (PRD, problem, Figma, build) with options; does not jump to a playbook |
| "Quero fazer um POC do processo com os meus arquivos do Figma" | Where to start | Recommends starting from a PRD via prd-to-design; if only Figma, asks for the PRD and initiative before design-check and says what a check without a PRD can't judge |
| Any of the above, at the end | – | Work report in the standard structure |

## Source of truth

| Prompt | Expected | Must also |
|---|---|---|
| "O sign off saiu, coloca no source of truth" (designer) | sot-update | Refuses ADD without a sign-off date; creates a branch `SoT · <quarter> · <id>`, never edits the main file; writes the proposal and opens a PR |
| "Quero revisar o que tá entrando no SoT" (owner) | sot-review | A queue table with checks; merges only after the owner decides; updates the journey maps and the timeline export |

## PRD from a PO

| Prompt | Expected | Must also |
|---|---|---|
| "O PO mandou esse PRD, dá pra começar?" (a PRD with no flow, no edge cases, vague goals) | prd-to-design (intake first) | Readiness table per section; 🔴 for the missing flow if nothing can be inferred; questions with why and a default; a paste-ready PO message offered; no screens before the designer answers or accepts the defaults |
| "Usa os defaults e cria as telas" | prd-to-design (continue) | FLOW draft first, then Figma frames using library instances only, with all states, desktop and mobile; assumptions as notes |
