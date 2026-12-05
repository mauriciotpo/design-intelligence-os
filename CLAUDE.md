<!-- Generated from AGENTS.md · 2bb2efb584fcf92adeea6a80521a1679de108f58812eae21cc2589a6e28c31ee -->

# BCA Design Intelligence OS

## Intake and resume

Read [PRODUCT.md](PRODUCT.md), [DESIGN.md](DESIGN.md), and [policies/v1.md](policies/v1.md). Use [the onboarding guide](docs/ONBOARDING.md) to start the repo. Use [the playbook map](docs/PLAYBOOK.md) for the adjacent website.

For product journeys, use the [versioned source of truth](docs/SOURCE-OF-TRUTH.md). Pin the fiscal quarter, feature, and immutable snapshot in the brief. If the brief does not name a quarter, start from the verified As-Is view. For orientation, read [the current product state](docs/PRODUCT-STATE.md); it is a design reference, not verified As-Is. Future plans require separate status and evidence.

Open the feature's brief and [checkpoint](docs/CHECKPOINT.md) under `features/<feature-slug>/`; start new ones from [the brief template](docs/FEATURE-BRIEF-TEMPLATE.md) and [the checkpoint template](docs/CHECKPOINT-TEMPLATE.md). Run `npm run --silent bca -- context <previous-context.json>` on resumption. On first use, omit the file. Summarize changed inputs, stale evidence, and the first unfinished acceptance check before continuing. Use the checkpoint's accepted revision and owner decisions for that feature. Ask only for missing scope, authority, or acceptance evidence.

## Route a normal design brief

Choose the stage in [the workflow](workflows/v1.json). Run `npm run --silent bca -- route <stage> <mode>` and the active host probe. Treat the route as a plan. The designer can describe their goal and reference in ordinary language. Infer fidelity mode when asked to reproduce an approved reference. Default to fidelity if a reference exists and the brief does not authorize exploration.

Extract the relevant intents from the brief and use [the capability workflow](docs/CAPABILITIES.md). After bootstrap, run `intake <stage> <mode> <comma-separated-intents>` before checking the build. Routing records a planned or blocked selection. The report separately lists observed local checks and limited fallback evidence. Skills marked user-invoked require an explicit request and an approved installed revision.

- **Discover** uses product context, consented evidence, and a measurable outcome.
- **Design** resolves SuperCharge and applies the design checklist. Route interface critique and motion to their specific capabilities.
- **Develop** uses the smallest working change, shared exports and tokens, and tests for affected behaviour. Record any contribution proposal. Build [prototypes](docs/PROTOTYPES.md) as the full page in context, with the reference's real icons, images and input behaviour, runnable with `npm run prototypes:serve` and deployable as a static build.
- **QA** runs versioned checks and independent reviews. Cover the normal journey and the affected boundaries.

In fidelity mode preserve approved hierarchy, layout, states, copy and motion. Record proposed design improvements separately. Check exact references at matching viewports, states and data.

Use [the capability registry](skills/registry.json) for selection and [the lock](skills/lock.json) for executable local methods. External candidates require maintainer-approved revisions and verified host activation before use. If a candidate is unavailable, run its listed fallback and record the actual method. Never infer execution from discovery. Record capability, version, reason, loaded/executed status, output and limitations.

Check verified Storybook documentation and released package exports before Figma. To compose or review a page, use [the SuperCharge page composition guide](docs/SUPERCHARGE.md) for the shell, sections, tokens and component status, and run `npm run --silent bca -- components <comma-separated names>` for each component's registry status and next action. Resolve each requested component, layout and token against approved evidence. Leave unavailable mappings blocked and record a contribution proposal. Keep internal sources read-only and use approved local evidence.

For user-facing changes, request independent UI and UX reviews as applicable. Give fresh QA the build identity and normal and boundary journeys. Record IDs, findings, dispositions, and passed, failed or untested checks. Keep release blocked pending independent evidence and owner sign-off.

At release, turn shipped decisions into a [release handoff](docs/RELEASE-LOOP.md) on a `release/` branch and submit it back to the shared hub. Update `PRODUCT.md` and `DESIGN.md` in the same PR where their guidance changes. Record the reason when either stays unchanged. Treat only reviewed changes merged into the hub as shared context for the next project.
