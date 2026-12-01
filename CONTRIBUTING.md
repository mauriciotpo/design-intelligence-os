# Contributing

## Start a change

Read [Designer onboarding](docs/ONBOARDING.md) and [the repository instructions](AGENTS.md). Use a feature branch from the team's accepted revision. Open the repo in your approved assistant and give it the problem, audience, market, desired outcome, and reference. Specify whether the work must match the reference or can explore alternatives.

Keep the brief, approval, decision owner, and evidence in the approved private workspace. Record the last accepted commit, build, source versions, and next acceptance check in the [feature checkpoint](docs/CHECKPOINT.md). Keep credentials, raw participant data, and unrestricted exports outside Git. Store local run output under `.run/`, which Git ignores.

## Validate and request review

1. Follow the [local setup and test commands](README.md#run-locally). Run the affected tests first, then the fixture browser check when the change affects a journey. Record exit codes and distinguish a successful fixture check from a release gate.
2. Resolve applicable components, layouts, and tokens against approved SuperCharge sources. Record missing mappings and outstanding access. Use [the capability guide](docs/CAPABILITIES.md) to record the route, methods actually executed, and any fallback.
3. If you edit `AGENTS.md`, regenerate its host adapters and check for drift. For user-facing changes, include independent UI and UX findings as applicable and fresh QA on the integrated build.
4. Open a pull request with the brief, build, findings, and actual test results. State which checks remain untested and why. Use English for shared docs, pull requests, and handoffs. Preserve locale-specific test copy when it is part of the acceptance criteria.
5. After review, update the checkpoint and [changelog](CHANGELOG.md) for accepted changes. Follow the team's merge and release approval process.
