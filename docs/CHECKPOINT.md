# Feature checkpoint

Keep one versioned checkpoint per active feature in the approved private workspace. Store the accepted checkpoint alongside the matching feature brief. Use PR review and a release tag or commit to promote shared changes to product guidance, design rules, or the capability registry. Record the reason, affected checks and decision owner in the PR and checkpoint. The next agent should read this record before using any chat recap.

| Record | Capture |
|---|---|
| Feature and decision owner | Goal, audience, market, brief or PRD revision, fidelity or exploration, current stage |
| Accepted baseline | Last accepted Git commit, release or replica revision, exact Figma and Storybook revisions, package versions and approval |
| Decisions and learning | Accepted choice, rationale, rejected alternatives, evidence references, KPI and limitations |
| Prior decision check | Sources searched, earlier feature, designer, decision date and approver, source revision, scope match, and any pending exception or rule change |
| Last completed work | Build, reviewed evidence and results, adoption or deferral of findings, exceptions and contributions |
| Resume point | First unfinished acceptance check, expected outcome, owner and blockers |
| Responsive references | Web, tablet and mobile links, missing references, approved adaptations and verification status by format |
| Reuse and capability evidence | Component, variant, token and source references, skills actually run, approved fallbacks and unresolved access |
| Context snapshot | Path to the saved machine-readable input hashes for this feature |

Save a snapshot after an accepted milestone. Use a private path approved for the feature and keep the previous snapshot until you have recorded what changed.

```sh
npm run --silent bca -- context > accepted-context.json
npm run --silent bca -- context accepted-context.json
```

The CLI lists added, removed and changed inputs and tells you which evidence to revisit. It watches Markdown at the repository root and under `docs/`, `features/` and `releases/`, plus the listed registry, fixture and CLI inputs. It detects uncommitted changes too. Run both commands with the same `BCA_RUN_DIR` if you use a custom run directory. The report status indicates whether the available run matches the current build, watched files and project state. Also check references and teammate decisions against their original sources. Compare unresolved inputs before accepting a new snapshot. Never write the comparison output over its own input.

If a required file such as `DESIGN.md` is missing, `context` identifies the removal and marks the earlier report stale. Restore the required file before running `check`. The check exits with a file error and leaves the earlier report in place.
