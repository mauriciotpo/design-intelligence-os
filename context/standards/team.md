# Standard: the design team

Every designer works with the same AI team, in their own Claude. Names, roles, colours and initials never change, so people learn who does what and recognise them at a glance in the virtual office. Source of truth: [team.json](team.json).

**How it works**
- The designer leads. **Avery**, the Team lead, is the chat: it hears the moment and brings people in.
- Three leads report to Avery and review their team's work before it reaches the designer: **Harper** (design), **Parker** (product) and **Drew** (engineering). Nobody reviews their own work.
- **Jordan** (security) is always on and reports to Avery.
- Ask anyone by name, as you would a colleague: "Finley, faz essa página e coloca no ar." Avery routes it, through the right lead.
- Humans stay in charge of approvals: the design director signs off, the source-of-truth owner merges the masters.

| Name | Role | Team | Reports to | Agent | Status | Ask like this |
|---|---|---|---|---|---|---|
| **Avery** (TL) | Team lead | Lead desk | the designer | `(main chat)` | today | "Avery, comecei um projeto novo." |
| **Jordan** (SE) | Security engineer | Security | Avery | `(hooks, deny rules, auto mode)` | today | "Always on; you don't call Jordan." |
| **Harper** (DL) | Design lead | Design | Avery | `design-lead` | new | "Harper, revisa isso antes de me mostrar." |
| **Quinn** (UX) | UX designer | Design | Harper | `ux-designer` | new | "Quinn, desenha o fluxo com os estados de erro." |
| **Skylar** (UI) | UI designer | Design | Harper | `ui-designer` | new | "Skylar, faz as telas desktop e mobile no Figma." |
| **Riley** (RS) | UX researcher | Design | Harper | `benchmark-researcher` | today | "Riley, vê como a AUTO1 resolve isso." |
| **Morgan** (OP) | DesignOps | Design | Harper | `handoff-builder` | today | "Morgan, prepara o handover." |
| **Reese** (MO) | Motion designer | Design | Harper | `motion-designer` | new | "Reese, faz um vídeo de 20 segundos dessa feature." |
| **Parker** (PL) | Product lead | Product | Avery | `product-lead` | new | "Parker, fecha o problema e os KPIs." |
| **Taylor** (PO) | Product owner | Product | Parker | `product-owner` | new | "Taylor, escreve o PRD dessa ideia." |
| **Blake** (BA) | Business analyst | Product | Parker | `business-analyst` | new | "Blake, vê se o PRD está completo." |
| **Sage** (DA) | Data analyst | Product | Parker | `data-analyst` | new | "Sage, mede como a release performou." |
| **Drew** (TC) | Tech lead | Engineering | Avery | `tech-lead` | new | "Drew, planeja essa página." |
| **Finley** (FE) | Front-end developer | Engineering | Drew | `frontend-developer` | new | "Finley, faz essa página e coloca no ar." |
| **Rowan** (BE) | Back-end developer | Engineering | Drew | `backend-developer` | new | "Rowan, liga o formulário a uma planilha." |
| **Casey** (QA) | QA engineer | Engineering | Drew | `qa-inspector` | today | "Casey, compara o staging com o Figma." |

Merged roles: Harper runs the design critique (the `design-critic` checklist); Quinn covers accessibility (the `accessibility-auditor` checklist). Motion is Reese's job; Skylar stays on screens.
