# Standard: the design team

Every designer works with the same AI team, in their own Claude. The names were chosen to sound different from each other in any accent (each starts with a different letter, none rhyme), so a spoken request never reaches the wrong person. Names, roles, colours and initials never change, so people learn who does what and recognise them at a glance in the virtual office. Source of truth: [team.json](team.json).

**How it works**
- The designer leads. **Morgan**, the Team lead, is the chat: it hears the moment and brings people in.
- Three leads report to Morgan and review their team's work before it reaches the designer: **Harper** (design), **Wesley** (product) and **Drew** (engineering). Nobody reviews their own work.
- **Vance** (security) is always on and reports to Morgan.
- Ask anyone by name, as you would a colleague: "Gray, faz essa página e coloca no ar." Morgan routes it, through the right lead.
- Humans stay in charge of approvals: the design director signs off, the source-of-truth owner merges the masters.

| Name | Role | Team | Reports to | Agent | Status | Ask like this |
|---|---|---|---|---|---|---|
| **Morgan** (TL) | Team lead | Lead desk | the designer | `(main chat)` | today | "Morgan, comecei um projeto novo." |
| **Vance** (SE) | Security engineer | Security | Morgan | `(hooks, deny rules, auto mode)` | today | "Always on; you don't call Vance." |
| **Harper** (DL) | Design lead | Design | Morgan | `design-lead` | new | "Harper, revisa isso antes de me mostrar." |
| **Quinn** (UX) | UX designer | Design | Harper | `ux-designer` | new | "Quinn, desenha o fluxo com os estados de erro." |
| **Skyler** (UI) | UI designer | Design | Harper | `ui-designer` | new | "Skyler, faz as telas desktop e mobile no Figma." |
| **Ivy** (RS) | UX researcher | Design | Harper | `benchmark-researcher` | today | "Ivy, vê como a AUTO1 resolve isso." |
| **Otto** (OP) | DesignOps | Design | Harper | `handoff-builder` | today | "Otto, prepara o handover." |
| **Juno** (MO) | Motion designer | Design | Harper | `motion-designer` | new | "Juno, faz um vídeo de 20 segundos dessa feature." |
| **Wesley** (PL) | Product lead | Product | Morgan | `product-lead` | new | "Wesley, fecha o problema e os KPIs." |
| **Taylor** (PO) | Product owner | Product | Wesley | `product-owner` | new | "Taylor, escreve o PRD dessa ideia." |
| **Uma** (BA) | Business analyst | Product | Wesley | `business-analyst` | new | "Uma, vê se o PRD está completo." |
| **Ellis** (DA) | Data analyst | Product | Wesley | `data-analyst` | new | "Ellis, mede como a release performou." |
| **Drew** (TC) | Tech lead | Engineering | Morgan | `tech-lead` | new | "Drew, planeja essa página." |
| **Gray** (FE) | Front-end developer | Engineering | Drew | `frontend-developer` | new | "Gray, faz essa página e coloca no ar." |
| **Rowan** (BE) | Back-end developer | Engineering | Drew | `backend-developer` | new | "Rowan, liga o formulário a uma planilha." |
| **Casey** (QA) | QA engineer | Engineering | Drew | `qa-inspector` | today | "Casey, compara o staging com o Figma." |

Merged roles: Harper runs the design critique (the `design-critic` checklist); Quinn covers accessibility (the `accessibility-auditor` checklist). Motion is Juno's job; Skyler stays on screens.
