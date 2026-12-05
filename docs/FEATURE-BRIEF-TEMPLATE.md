# Feature brief: <Feature name>

Copy this file to `features/<feature-slug>/BRIEF.md` and fill it in. Leave a value as `pending` when it is unknown; do not invent it. The agent asks only for missing scope, authority or acceptance evidence.

## Problem and outcome

- **Problem:** what is wrong today, for whom, and how we know.
- **Audience:** buyer, vendor, admin or another role; market or markets.
- **Intended outcome:** the change in behaviour we expect.
- **Product surface:** ESP, App, MyBCA, Vendor Portal, Admin, CMS or Whitelabel (see `docs/PRODUCT-STATE.md`).

## References and authority

- **Mode:** fidelity (reproduce an approved reference) or explore (authorised exploration).
- **Product source of truth:** fiscal quarter, feature and snapshot ID, or `pending`.
- **Figma reference:** file, page and exact node IDs.
- **PRD or ticket:** link and revision.
- **Decision owner:** name and role.

## Rules and states

- **Business rules:** each rule with its source and owner.
- **Normal journey:** the steps a user completes.
- **Boundary cases:** empty, loading, error, retry, duplicate, permission, timeout and the rules above.
- **Localisation and breakpoints:** languages, markets, desktop and mobile widths.

## Components

List each component with its registry status. Run `npm run --silent bca -- components <comma-separated names>` and paste the result summary.

| Component | Status | Figma node | Storybook story | Action |
|---|---|---|---|---|
| | | | | |

## Measurement

| KPI | Definition | Source | Owner | Baseline | Target | Window |
|---|---|---|---|---|---|---|
| | | | | pending | | |

## Research and hypothesis

- **Observations:** cited, consented evidence.
- **Hypothesis:** if we change X for Y, then Z improves, measured by the KPI.
- **Constraints:** technical, legal, timeline.

## Acceptance

- [ ] Acceptance criterion, each one testable.
- [ ] The prototype shows the full page in context, with real icons and images, and runs with `npm run prototypes:serve` ([prototype rules](../docs/PROTOTYPES.md)).
