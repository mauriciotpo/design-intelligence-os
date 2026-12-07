# BCA handoff anatomy (v1)

> GAP: Align with the team's best existing handoff file. Add its link here as the reference example.

Page name: `🚀 Handoff — <Feature> — <Release>`. Sections run top to bottom, each as a Figma Section with this exact title:

| # | Section | Contents | Done when |
|---|---|---|---|
| 0 | **Cover** | Feature, status (WIP / Ready for dev / In QA / Shipped), owner, PM, eng lead, PRD link, ticket links, last updated | All links work |
| 1 | **Flow** | Flow map of the screens in order, with entry and exit points | Every screen below appears in the flow |
| 2 | **Screens** | Each screen at **1440**, **768** and **360**, in flow order | All three breakpoints present |
| 3 | **States** | Matrix of screen × state: default, loading, empty, error, success, disabled, partial data, long copy / German | Every PRD state is drawn |
| 4 | **Interactions & motion** | Prototype links, hover/focus/press, transitions (duration, easing, from DESIGN.md defaults) | Every non-obvious interaction annotated |
| 5 | **Specs** | Annotations: spacing and size tokens, layout behaviour (fill/hug, min/max), truncation rules | Uses tokens, not raw px |
| 6 | **Components** | Inventory of SuperCharge components and variants used. DS gaps marked in red with a reason | No unexplained detached instances |
| 7 | **Copy & i18n** | Table: key, EN, DE (and other markets), character limits, legal copy flagged | Copy final and approved |
| 8 | **Accessibility** | Focus order, labels for icon buttons, error announcements, contrast notes, reduced-motion behaviour | Every interactive element covered |
| 9 | **Analytics** | Events and properties per interaction, mapped to PRD KPIs | Matches PRD section 10 |
| 10 | **Changelog** | Date, what changed, why, who | Updated on every change after "Ready for dev" |

## Naming convention
Frames: `<Flow> / <Screen> / <State> / <Breakpoint>`, for example `Collection / Request form / Error / 360`.

## Status labels
Use the same four labels everywhere: **WIP**, **Ready for dev**, **In QA**, **Shipped**.
