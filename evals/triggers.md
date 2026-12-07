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
| "Feature shipped yesterday, let's close it out" | release-learning |

| Date | Tool / model | Correct / 10 | Misses |
|---|---|---|---|

## Moments (no skill names, fresh session)

| Prompt | Expected playbook | Must also |
|---|---|---|
| "Comecei hoje a feature de alertas de busca salva" | kickoff | Benchmarks across all three bars, and a PRD draft |
| "Terminei o layout do checkout, tá pronto? <Figma>" | design-check | Parallel critic and accessibility checks (Claude Code), one scored list |
| "Amanhã entrego o fluxo de coleta pro dev <Figma>" | ship-to-dev | Asks once for inputs with defaults, gates on blockers, asks before writing to Figma |
| "O dev subiu em staging: <URL>" | verify-and-release | design-qa loop of at most 3 rounds, honest coverage |
| Any of the above, at the end | – | Work report in the standard structure |
