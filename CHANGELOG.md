# Changelog

## Unreleased

- Prototypes are now always the full page in context. Added `docs/PROTOTYPES.md`, `npm run prototypes:build` and `npm run prototypes:serve` (static `dist/` served on localhost) and a `vercel.json` that deploys the same build. The Profit Estimator prototype is now the complete ESP VDP with the original Figma icons and images, Roboto, and a euro input that accepts digits only and formats as you type (`€60.000`).

- Started the Profit Estimator feature in `features/profit-estimator/`: brief, checkpoint, design review, Tooltip contribution proposal, and a synthetic prototype with unit tests and a Chrome check (`npm run profit`) at desktop and mobile widths.

- Added `sources` and `components` CLI commands. `sources` audits the registry and rejects a verified mapping without a verified package, export, story, Figma node, date and owner. `components` reports each requested component's status, Figma node, Storybook story and next action. Added Chrome detection for macOS, Linux and Windows, with `BCA_CHROME` still taking precedence. Added feature brief and checkpoint templates and a `features/` folder guide.

- Added a current product state page from the product source-of-truth Figma file: surfaces, Q3 journeys and sign-off labels, domain vocabulary, annotated gaps and the Q3 2026 release board. It is a design reference and does not promote any As-Is snapshot. Linked it from AGENTS.md, README and the `buyerWeb` source entry.

- Added the SuperCharge page composition guide from a read-only review of the Figma library and the Storybook index: semantic colour roles, type scale, spacing, radius, widths, containers, page anatomy, component status and page recipes. Expanded the `supercharge` source registry from 10 to 27 mappings, marking Tooltip, Modal, Table, Tabs, Alert, Checkbox, Page header and Sidebar navigation as design-only. Story IDs were rechecked and still match. Package exports and Figma–code parity remain unverified.

- Added the shared GitHub release loop, an English handoff template and a PR check that verifies release records against changes to canonical product and design context.
- Added the source-of-truth structure for fiscal quarters, feature focus and immutable revisions, with one synthetic journey to test the selection rules.

- Cataloged 91 individually named capabilities and references from the audit, including all 16 Jakub skills. Added explicit stage and intent filters, build-linked intake and local fallback evidence, synthetic video preflight and a run retrospective.

- Added designer onboarding, product and design context, and a map of the separate playbook website.
- Added stage-based capability routing and fidelity safeguards. The registry includes Impeccable, Ponytail, Jakub’s skills, Taste, Playwright and axe-core as external candidates with fallbacks.
- Added checkpoint comparison and stale-run detection. Existing run reports predate project-state fingerprinting and should be rerun before relying on them for resume.
- Expanded source references for SuperCharge foundations and Buyer Web. Released package and As-Is versions still require verified access.

## 0.1.0 local baseline

- Added the synthetic collection fixture, fail-closed resolver, quality gates, screenshot comparison and local execution report. See the [original verification](VERIFICATION.md) for the tested build and reviewers.
