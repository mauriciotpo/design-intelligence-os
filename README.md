# BCA Design Intelligence OS

Local starter for a versioned design delivery workflow. The first target is a synthetic collection request using a local fixture package. Internal sources enter as read-only evidence. The SuperCharge route stops at source access until approved package artifacts and exact mappings can be verified.

| If you want to… | Start here |
|---|---|
| Run your first design task | [Designer onboarding](docs/ONBOARDING.md) |
| Understand the product or design rules | [Product context](PRODUCT.md) and [design context](DESIGN.md) |
| Compose a page from SuperCharge | [Page composition guide](docs/SUPERCHARGE.md) |
| See what the product looks like today | [Current product state](docs/PRODUCT-STATE.md) |
| Start a feature | [Brief template](docs/FEATURE-BRIEF-TEMPLATE.md) and [checkpoint template](docs/CHECKPOINT-TEMPLATE.md) in `features/<feature-slug>/` |
| Resume someone else's work | [Feature checkpoint](docs/CHECKPOINT.md) and [changelog](CHANGELOG.md) |
| Return release learning to the hub | [Project start and release loop](docs/RELEASE-LOOP.md) |
| Version and compare product journeys | [Versioned source of truth](docs/SOURCE-OF-TRUTH.md) |
| Contribute a change | [Contribution guide](CONTRIBUTING.md) |
| Understand how the playbook site fits | [Playbook map](docs/PLAYBOOK.md) |
| Launch the private team repo | [GitHub launch checklist](docs/GITHUB-LAUNCH.md) |

## Run locally

Requires Node.js 22+ and npm. Browser checks use installed Chrome via a temporary profile. The CLI finds Google Chrome in Applications on macOS, `google-chrome` or `chromium` on the `PATH` on Linux, and Chrome in Program Files on Windows. Set `BCA_CHROME` to an absolute executable path to override it. The profile may require permission to launch Chrome. Installation uses the local fixture dependency and the repository's dependency lockfile.

```sh
npm ci --offline --ignore-scripts --no-audit --no-fund
npm test
npm run bca -- bootstrap fixture
npm run bca -- capture
npm run bca -- check
npm run bca -- verify-trace
```

`check` exits 2 when requested fixture checks pass and release remains blocked. Exit 1 indicates a requested check failed or was blocked. Use `check --static` for the non-browser gates. Use `BCA_RUN_DIR=.run/another-run` consistently across commands to isolate runs. Bootstrap and capture refuse to overwrite existing project state or baseline metadata. After edits, increment `revision` in the project state and rerun `check`. The report identifies the first unfinished gate and binds trace events and review entries to the build hash.

The browser sends keyboard actions and checks empty, invalid, retry, eligible and duplicate paths in desktop English and 360px German. Reload starts a new synthetic session. The visual check compares four exact PNG hashes against the explicitly captured fixture baseline on the same Chrome/platform. It detects fixture drift and leaves Figma fidelity and assistive-technology testing pending. Review the PNGs before promoting a new baseline. A browser pass here exercises Chrome at two widths and a limited accessibility subset.

## Source and reuse

- `sources/v1.json` records observations from the earlier workspace audit and links to Figma and Storybook. Designs and docs can be inspected with approved read-only access. Released package versions, exported types, Figma publication revision, mapping verification and parity remain open. The old playbook bundle provides a published distribution observation for one Button variant.
- The fixture spec only permits exact per-slot package exports and per-role semantic tokens. A local substitute, unknown role, or unavailable source fails the relevant gate. Product integration requires an approved adapter bound to verified artifacts. Try the blocked path using `BCA_RUN_DIR=.run/supercharge npm run bca -- bootstrap supercharge` followed by `BCA_RUN_DIR=.run/supercharge npm run bca -- check`.
- Run `npm run --silent bca -- components Button,Tooltip,Table` to see each component's registry status, Figma node, Storybook story and next action. Run `npm run --silent bca -- sources` to audit the registry; it fails when a mapping is marked verified without a verified package, export, story, Figma node, date and owner.
- Use `npm run bca -- propose "Pattern" "Reason and impact"` to log a pending contribution. Record alternatives, scope, expiry and acceptance evidence during review. It grants no reuse override. See the [policy](policies/v1.md) and [workflow](workflows/v1.json) for source lineage, knowledge, KPI evidence, reviews and delivery.
- Review entries in project state use `role`, `reviewer`, `build`, `status` and `evidence`. Only exact-build entries from three distinct reviewer IDs other than the fixture owner can satisfy the review gate. These are owner-maintained records. Reviewer identity and approval are not authenticated by this CLI. Release stays blocked in this starter.

## Runtime support

Run `npm run bca -- probe <host>` with `chatgpt`, `codex`, `claude`, `cursor` or `copilot`. This checks adapter presence or drift and local binary availability. Each host's fresh-session activation, shell, browser and delegation require separate evidence.

| Host | Entry route |
|---|---|
| ChatGPT | Attach canonical instructions and relevant policy manually. Confirm available tools and source permissions for the session. |
| Codex | Canonical `AGENTS.md`. CLI and delegation were exercised during development. Fresh-session loading of this starter remains to be tested. |
| Claude | Generated `CLAUDE.md` for Claude Code. Other Claude surfaces require separate validation. |
| Cursor | Generated project rule under `.cursor/rules/`. Validate its activation in the chosen mode. |
| Copilot | Generated repository instructions under `.github/`. Validate support and activation in the chosen client and feature. |

Regenerate adapters after canonical edits with `npm run bca -- adapters`. Use `npm run --silent bca -- route <stage> <mode>` to inspect capability routing, including external candidates and local fallbacks. Locked local method versions appear in run evidence. Host adapters do not grant any capability or install external skills.

See [capability selection and evidence](docs/CAPABILITIES.md) for intent-specific routing, build-linked intake, synthetic video preflight, and a retrospective from recorded gates.

## Publish and pilot

Maintainers can use the [private GitHub launch checklist](docs/GITHUB-LAUNCH.md) to verify the destination, review what will be shared, grant team access, and run the first designer pilot.

Pilot one collection-request journey in a fresh Codex session with a normal design brief. Confirm automatic instruction loading, a verified released layout, field and action with their token roles, a product-owner business rule and one discovery KPI. Run desktop and localized mobile paths, compare with an approved reference and capture fresh review IDs before considering To-Be.
