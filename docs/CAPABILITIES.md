# Capability selection and evidence

The [inventory](../skills/inventory.json) is the searchable catalog. It distinguishes skills, standards, examples, services, libraries and internal artifacts. Unresolved upstream URLs or exact revisions remain open. The [runtime registry](../skills/registry.json) and lock govern the fixture methods that can execute. No external item is pinned or installed by this workflow.

## Route a brief and record the result

An agent translates the designer’s brief into a stage and narrow intents. The CLI uses those explicit inputs. In a fresh approved host, verify that an ordinary brief produces the expected translation and the agent reads both context files.

```sh
npm run --silent bca -- inventory
npm run --silent bca -- route qa fidelity boundaries,layout,accessibility
npm run --silent bca -- intake qa fidelity boundaries,layout,accessibility
npm run --silent bca -- check
npm run --silent bca -- retro
```

Bootstrap the intended project before intake. The intake saves the hashes of the product and design files, the stage, intents and build identity. A changed project or watched input makes earlier routing stale. A replacement intake requires a fresh check before delivery or retrospective. The CLI rejects intents that do not apply to the requested stage. Read `routing` in the report to distinguish a candidate, reference, fallback or blocked item from actual local checks. Chrome evidence for a fixture fallback covers only the named checks.

The 16 Jakub entries have individual criteria and upstream paths. The upstream project documents some as user-invoked. Record that constraint and confirm the exact revision and host installation before activation. In fidelity work, preserve the approved reference. Experimental autonomous work remains blocked.

## Delivery and learning

Use `route delivery explore video,storyboard` to see planning candidates. `delivery-preflight <manifest.json>` validates a **synthetic rehearsal**. The manifest needs the current report's `build`, an `approval` object with the same `build`, `owner`, `reference` and `scope` set to `synthetic-rehearsal`, plus `storyboard`, `captionsPlan`, capture IDs from `report.captures`, and `claims` with `text`, `source` and kind `observed-fixture` or `hypothesis`. The current browser, visual and trace gates must pass and the capture bytes must match. Exit code 2 means preflight passed and rendering remains blocked. Exit code 1 means a requirement failed. This step validates a manifest, no film is generated.

For production delivery, obtain signed To-Be, approved story and build capture, a pinned renderer and a review of claims, captions and the finished output. Record expected impact as a hypothesis until measurement.

`retro` writes a proposal from current run evidence under the run directory. The lead can review it, assign an owner and submit changes through normal review. It does not update the policy, install a skill, or infer recurrence or token savings.

## Coverage still missing

- Discovery and strategy still need approved methods for interviews, competitive evidence, JTBD, information architecture and service design.
- Testing and measurement still need participant recruitment and consent, experiment design, event verification, and post-release analytics access.
- Delivery still needs an executive deck and engineering handoff from signed evidence, certified capture and rendering, and preview access checks.
- Operations still need a native fresh-session test, approved model and context routing, private CI, permission review, and repeatable capability evaluations.
- The SuperCharge gate still needs verified Core, Web and Icons artifacts, licensed read access and versioned mappings. The synthetic resolver cannot establish package access or Figma parity.
