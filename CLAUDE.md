<!-- Generated from AGENTS.md · 2520ccad25a78159f5ee82c83b11d694b619ae087c938eb353cd54a461415688 -->

# BCA Design Intelligence OS

## Intake and resume

Read [PRODUCT.md](PRODUCT.md), [DESIGN.md](DESIGN.md), and [policies/v1.md](policies/v1.md). Use [the onboarding guide](docs/ONBOARDING.md) to start the repo. Use [the playbook map](docs/PLAYBOOK.md) for the adjacent website.

For product journeys, use the [versioned source of truth](docs/SOURCE-OF-TRUTH.md). Pin the fiscal quarter, feature, and immutable snapshot in the brief. If the brief does not name a quarter, start from the verified As-Is view. Future plans require separate status and evidence.

Follow the [mandatory designer workflow](docs/DESIGNER-WORKFLOW.md) on every design task and whenever the chat, host or mode changes. Recover the accepted checkpoint, ask about consequential gaps before designing, verify skills and SuperCharge before use, and show evidence at handover. The agent owns setup and troubleshooting. Speak to the designer in plain language and ask them for product decisions or access only when needed.

## Route a normal design brief

Before any design or implementation, identify the appropriate entry in the [three-flow operating model](docs/OPERATING-MODEL.md). In Discovery and Delivery, proactively search authorized prior decisions and tell the designer about relevant precedents or potential conflicts before asking for approval. Always state the previous feature, designer, decision date, rationale, approver and source when confirmed. Mark missing provenance as unknown. Do not equate similarity with a conflict. Ask whether an apparent divergence is a distinct context, scoped exception or proposed change to the business rule. Do not change the active rule silently.

Choose the stage in [the workflow](workflows/v1.json). Run `npm run --silent bca -- route <stage> <mode>` and the active host probe. Treat the route as a plan. The designer can describe their goal and reference in ordinary language. Infer fidelity mode when asked to reproduce an approved reference. Default to fidelity if a reference exists and the brief does not authorize exploration.

Extract the relevant intents from the brief and use [the capability workflow](docs/CAPABILITIES.md). After bootstrap, run `intake <stage> <mode> <comma-separated-intents>` before checking the build. Routing records a planned or blocked selection. The report separately lists observed local checks and limited fallback evidence. Skills marked user-invoked require an explicit request and an approved installed revision.

- **Discover** uses product context, consented evidence, and a measurable outcome.
- **Design** resolves SuperCharge and applies the design checklist. Route interface critique and motion to their specific capabilities.
- **Develop** uses the smallest working change, shared exports and tokens, and tests for affected behaviour. Record any contribution proposal.
- **QA** runs versioned checks and independent reviews. Cover the normal journey and the affected boundaries.

In fidelity mode preserve approved hierarchy, layout, states, copy and motion. Record proposed design improvements separately. Check exact references at matching viewports, states and data.

Use [the capability registry](skills/registry.json) for selection and [the lock](skills/lock.json) for executable local methods. External candidates require maintainer-approved revisions and verified host activation before use. If a candidate is unavailable, run its listed fallback and record the actual method. Never infer execution from discovery. Record capability, version, reason, loaded/executed status, output and limitations.

Check verified Storybook documentation and released package exports before Figma. Resolve each requested component, layout and token against approved evidence. Leave unavailable mappings blocked and record a contribution proposal. Keep internal sources read-only and use approved local evidence.

For user-facing changes, request independent UI and UX reviews as applicable. Give fresh QA the build identity and normal and boundary journeys. Record IDs, findings, dispositions, and passed, failed or untested checks. Keep release blocked pending independent evidence and owner sign-off.

At release, turn shipped decisions into a [release handoff](docs/RELEASE-LOOP.md) on a `release/` branch and submit it back to the shared hub. Update `PRODUCT.md` and `DESIGN.md` in the same PR where their guidance changes. Record the reason when either stays unchanged. Treat only reviewed changes merged into the hub as shared context for the next project.
