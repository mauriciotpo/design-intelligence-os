---
name: prd-to-design
description: Delivery-track playbook for when a PRD arrives (often from a PO, often incomplete). Checks readiness, asks the designer the right questions, fills gaps with labelled design proposals, drafts the flow, and generates first-draft screens in Figma with SuperCharge, in the team's handover structure (all states, desktop and mobile). Use for "the PO sent the PRD", "recebi o PRD", "começar a desenhar a partir do PRD", "cria as telas desse PRD", "tem informação suficiente pra começar?".
---

# Playbook: PRD → design

Turns a PRD into a first, complete, on-system draft fast, so designers spend their time on judgement instead of setup. The screens are a **starting point**: the designer owns every decision.

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

**Inputs to ask for once** (defaults in brackets): the PRD (any format), the initiative [create one in `initiatives/` from the PRD], the Figma target [new file `<Feature> | Source of truth (Q<n>)` with the handover page structure], platforms [web desktop 1440 + mobile 375; app too if the PRD mentions it], and the quarter.

## Steps
1. **Intake**: run `skills/prd` in Intake mode. Show the readiness table and the questions (🔴/🟡/⚪, each with a default).
   - **Gate**: with 🔴 items, wait for the designer's answers or their "use the defaults". Offer the paste-ready PO message.
   - Never design a 🔴 business rule silently.
2. **Normalise**: write the PRD in BCA format, with sources tagged (PO / *Design proposal: confirm with PO* / `GAP:`). Save it in `initiatives/<id>/delivery/prd.md` (or wherever the team keeps PRDs), and fill `initiatives/<id>/brief.md`.
3. **Context**, gathered in parallel where possible:
   - where the feature sits in the journey map (`context/product/journeys/`, the master SoT quarter page): the As-Is screens and the neighbouring steps;
   - the patterns that apply (`context/design/patterns/`, for example the lot card);
   - `DESIGN.md` tokens and components;
   - related decisions;
   - if the pattern is new to BCA, a quick `benchmark` (pattern bar first).
4. **Flow first** (cheap to change): draft the FLOW blueprint from PRD 04 and 06, in the handover's FLOW card format:
   - steps, decision points (YES/NO), routing outcomes and red edge-case callouts;
   - scope and success rules in the side panel.

   Show it to the designer and adjust before drawing screens.
5. **Generate the screens in Figma** (after a yes):
   - Load the Figma plugin skills `figma-use` and `figma-generate-design`.
   - Use `search_design_system` to find SuperCharge library components (*Super Charge DS*), and build with **library instances and variables only**. No hard-coded values.
   - Follow `context/standards/figma-build.md`, and the anatomy's **Overview: how it looks** for the exact layout.
   - Lay out in the handover structure: Overview phase band (one per PRD 07 phase) with FLOW, LOGGED OUT, LOGGED IN, EDGE CASES, ERROR and LOADING/EMPTY; desktop 1440 and mobile 375 for every flow point × state the PRD and checklist require.
   - Reuse BCA patterns as they are in the live product (header, lot card, filters).
   - Put the copy from the PRD, or realistic BCA copy, never lorem ipsum. Use German variants where markets require them.
   - Add @devs notes for interaction details, and *Open question* notes where an assumption was made.
   - Anything the library doesn't have gets placed as a clearly marked placeholder and listed for `ds-contribution`.
6. **Self-check**: a light `design-check` (the critic pass plus accessibility) on the generated frames. Fix obvious issues and list the rest.
7. **Hand back**: the Figma link, what was generated (flow points × states × platforms), assumptions to confirm, questions still open with the PO, and DS gaps.

## Work report
End with the work report from `context/standards/work-report.md`. *Next moment*: the designer iterates, then `design-check` before the review meetings, then the sign-off.
