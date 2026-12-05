# Local verification

Target `collection-request@1`, project revision 1. Build `8b373284672949ad0a81affe6acb7d3a81e51a7b76f8740c70f535a478dde56d`.

| Gate | Result | Evidence |
|---|---|---|
| Local source, reuse, documentation, trace | Passed | Fixture package resolves at 1.0.0. Static gates and persisted trace verification succeeded. |
| Automated regression suite | Passed | 11 tests. Wrong-role token, invented component, absent mapping, wrong version, missing trace and missing source access were rejected. |
| Browser journey | Passed by lead | Chrome 158.0.8127.88 on macOS ARM64. 1280 × 800 English and 360 × 740 German. Both passed keyboard submission, empty field, invalid recovery, success and same-session duplicate cases, focus, layout and label/live-region smoke checks. |
| Visual comparison | Passed by lead | Four PNG hashes matched the explicit fixture baseline. The lead also inspected the 360px German success capture. Figma fidelity remains untested. |
| SuperCharge source gate | Failed as expected | Separate SuperCharge bootstrap stopped at `source-access`, with browser and reuse untested. |
| Host adapters | Local probe passed | Three generated adapters current, canonical instructions present for Codex, manual route for ChatGPT. Fresh-session activation remains untested on all five. |

Local run artifacts are under `.run/pilot/`. The Git repository had no configured remote at the time of this record. It has since been published to GitHub; the records below stay as history for their builds.

## Independent reviews and changes

- **UI** `01a2312c-1266-7c10-a66f-9bc3fc19c49d`. Source review at 1280px English and 360px German. Grouped the label and field with a fixture spacing token, strengthened the action style, restored focus on rejection and extended browser assertions to check control clipping after outcomes. The reviewer could not exercise the browser.
- **UX** `01a2312c-1230-7cd3-96a1-b47d8245c49d`. Ran English and German handler logic in memory. Added code recovery guidance and preserved success confirmation on duplicate attempts. Scoped the duplicate rule to one fixture session. Persistent deduplication requires a released business rule and service integration. The reviewer could not exercise the browser.
- **QA** `01a2312e-bb47-7382-9a75-7abb60dcf343`. Passed on the integrated build. Independently reran 11 tests, both browser journeys and their boundaries, the persisted trace check, and four PNG comparisons. Evidence from temporary run `bca-qa-r1.Jidnwnbz` resides at `/private/tmp/bca-qa-r1.Jidnwnbz/report.json` and `/private/tmp/bca-qa-r1.Jidnwnbz/keyboard.log` on this machine.

The combined independent review gate remains blocked pending integrated UI and UX browser review. Owner sign-off, real SuperCharge mapping, Figma fidelity and fresh-session host activation remain open.

## Team onboarding update

Target `collection-request@1`, revision 1. Build `c25dcd0f524cb8068e5528b885b805cd7946c77eba11ec58a894638ea6cbb912`. The lead passed 15 automated tests, both fixture browser journeys and four screenshot comparisons. The earlier fixture review above is historical for this build.

- Initial onboarding QA `01a2313a-3163-7a60-bdcf-678aaf611128` found that a new brief and a README edit were missed, a removed input aborted comparison, and bootstrap printed the wrong directory. The fix watches repository guidance and feature Markdown, reports missing inputs, and prints the actual project path.
- Independent retest `01a2313d-08ee-7ca1-a57a-550549fd4ea0` passed those resume and bootstrap cases, stale report recovery, route selection and all 15 automated tests. Browser interaction and native-host activation were untested in that review. It confirmed that direct `check` fails if a required design file is removed; `context` still reports the removal and flags the retained report as stale.
- Fresh-session host activation, team-wide skill installation, private GitHub access and the real SuperCharge pilot remain open. No deployment was tested.

## Capability inventory and evidence pilot

Target `collection-request@1`, revision 1. Build `37527044a415656d62b6bbfbdee743b519c930dab096dcae45164cc8c78123cf`. The lead passed 18 automated tests, both fixture browser journeys and four screenshot comparisons. The report distinguishes external selection from the local Chrome checks for Playwright, axe-core, Jakub Break and Better Layout.

- Independent QA `01a23148-4bd8-7032-b637-01f0ba06a360` verified 91 IDs and the 16 Jakub records, validated source hashes and trace attribution, and exercised video preflight rejection cases. It found that retro used a superseded intake and routing accepted an intent outside its stage. The updated build rejects an old report after intake replacement and returns a diagnostic for unsupported intents.
- Independent regression retest `01a2314c-1955-75d3-ad1c-283829c304d2` passed both fixes in a separate offline run. Browser interaction and visual checks were outside this retest. Combined release review remained blocked.

## Release loop and versioned product journeys

- Independent QA `01a23154-d752-7072-8f8f-ee76a7ba3ad0` exercised a local synthetic release and found that a release branch could pass with another release's handoff. The validator now requires a new record matching the branch. Reviewers still verify the claimed revision against external release evidence.
- Independent retest `01a23158-6b5e-7d80-b38e-db4c26a84941` passed 25 tests, the matching-handoff check, snapshot immutability, pinned Q3 history, Q4 feature focus, and rejection of an unavailable Q3 feature. The checkout has no published Git revision. GitHub Actions, repository protection, live product sources and the future website controls were untested.
- Video preflight verifies a synthetic rehearsal against local evidence. It does not render a film or authorize release. External skill activation, a normal brief in a fresh host, real SuperCharge reuse and production delivery remain open.
