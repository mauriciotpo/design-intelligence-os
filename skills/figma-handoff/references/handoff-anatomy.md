# BCA handover anatomy

Source: the team's reference handover, [Free text search | Source of truth (Q3)](https://www.figma.com/design/MVoMqVeTawsoCclYZ8K0q4/Free-text-search-%7C-Source-of-truth--Q3-?node-id=8072-106749), shared by the design lead on 2026-12-07. **Copy that file's structure; don't invent a new one.**

A handover is **one Figma file per feature**, named `<Feature> | Source of truth (Q<n>)`, with these pages in this order:

| Page | What it holds | Done when |
|---|---|---|
| **Overview** | The whole feature, per delivery phase (see below) | Every phase band is complete |
| **Prototype** | Per phase, a *Desktop* and a *Mobile* prototype section. Each scenario is annotated in plain words ("If no recent searches or saved…", "If there is an error on the API…") | Main path plus every annotated scenario is clickable |
| **Components & Specs** | *Desktop* and *Mobile* columns. **Components Global**: the new or extended components as variant sets (for example `search-top-input` focused / 2 char / search, mobile variants, badges per sale type). **Patterns**: the component in each state composition (logged-in default, no recent searches, no results, results, no sales results, no vehicle results, loading, error) | Every new component has all variants for both platforms |
| ↳ **Documentation** | Link blocks to **Monday**, **Epic** and **Sign off** | All three links work |
| ↳ **QA – to be done** | One section per QA date: **Print screen** (build) on the left, **Designs** on the right, with notes tagged @devs | Filled by `design-qa` after build |
| **Cover** | 1920×1080: BCA logo, status badge (*Badges – Status updates*), FEATURE NAME, "DA Source of truth" | Status is current |
| **Archives** | Superseded explorations. Never deleted, never referenced by devs | – |
| **Presentation** | MacBook mockup preview for stakeholders (also used by `stakeholder-video`) | Optional |

## Overview page: one band per phase

Each delivery phase gets its own band, titled `PHASE <n> – <NAME>` (for example *PHASE 1 – FIRST APPROACH*, *PHASE 2 – TOTAL EXPERIENCE*). This matches the PRD's 07 rollout phases. Inside each band, the columns go left to right in this order:

1. **FLOW**: the blueprint card (1440 wide).
   - **Side panel** with the initiative name and *Scope & Success*, written as short rules per context (for example *Logged-in experience*, *Country resolution*), plus the **Flow legend**: grey = standard process or state, orange = logical decision point, blue = user or system action, green = final flow outcome, red = edge case.
   - **Flowchart**: start, numbered steps (STEP 2, STEP 3…), decision points with YES/NO outcomes, **Routing outcomes** at the end, and red edge-case callouts beside the step they affect.
2. **LOGGED OUT**: screens, or an explicit "No logged-out experience" frame saying what happens instead.
3. **LOGGED IN**: the main path, desktop (1440) and mobile (375), in flow order.
4. **EDGE CASES**: the edge cases from PRD section 06, shown in context (for example "sale ended" page states), with @devs notes.
5. **ERROR**: error states, distinguishing the cases devs must handle differently (for example *API error vs internet error*).
6. **LOADING/EMPTY**: loading and no-results states.

**@devs notes** (FigJam-style note widgets tagged `@devs`) carry interaction details next to the screen they describe, for example "1- focused 2- 2 char 3- 70 char". Localised variants (DE, PL…) sit next to the component they localise.

## BCA checks applied inside this structure (no extra pages)
- **SuperCharge**: everything in Components Global that is new is run through `ds-contribution`, with the contribution doc linked in an @devs note.
- **Accessibility**: focus order, labels for icon-only buttons, error announcements and reduced motion go in @devs notes on the LOGGED IN and ERROR columns.
- **Copy and i18n**: final copy in the frames. German or other long-locale variants sit beside the component, and German is tested at 360px.
- **Analytics**: if the PRD lists events, an @devs note on the FLOW card maps them to the steps.

## Naming
- Frames: `<Flow step> / <State> / <Desktop|Mobile>`, for example `Search dialog / No results / Mobile`.
- Status (Cover badge): **WIP**, **Ready for dev**, **In QA**, **Shipped**. GAP: confirm these match the *Badges – Status updates* component.
