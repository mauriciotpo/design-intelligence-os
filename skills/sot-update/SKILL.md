---
name: sot-update
description: Prepare a proposal to update the master source of truth (Figma "DA vs. Source of truth", one page per quarter) after a design sign-off or a release, as a Figma branch plus a hub record, for the source-of-truth owner to review. Use after sign-off or release, or when a designer says "update the source of truth", "atualiza o source of truth", "coloca no SoT", "manda pro source of truth".
---

# Source-of-truth update (proposal)

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

Read `context/standards/source-of-truth.md` first. **You never edit the master file's main branch.** You prepare a proposal, and the source-of-truth owner merges it.

## Inputs (ask once; most come from the initiative)
`initiatives/<id>/brief.md` gives the quarter, journey, pages, `signed_off`, `handover` and `release`. Ask only for what's missing: the sign-off post link, and which steps change.

## Steps
1. **Check eligibility**: ADD and UPDATE need a sign-off date (the director's final approval). Without one, stop and point to `design-sign-off`.
2. **Locate the target.** Open the quarter page in the master file (`get_metadata` on the page) and find the area and the step(s) by their label text. The journey pages in `context/product/journeys/` list the areas, steps and node ids. Decide the change type (ADD, UPDATE, REMOVE or GO LIVE), and for ADD, where the new step sits in the order.
3. **Check for conflicts.** List the other open proposals in `source-of-truth/proposals/<quarter>/` that touch the same area. Mention them in the proposal.
4. **Create the Figma branch** (after a yes): `create_branch` on the master file named `SoT · <quarter> · <initiative-id>`. Load `figma-use`, then in the **branch** only:
   - place instances of the signed-off frames from the handover file under the right step;
   - add or update the label block (NEW or REMOVED badge, `Signed off at <date>`, `Detailed design`), matching the existing label component;
   - for GO LIVE, swap the design frames for live screenshots. The designer provides them, or `qa-inspector` captures them.
   - Take before and after screenshots of the area.
   - If branching is unavailable, use a page named `📥 SoT proposals – <quarter>` in the master file instead, never the quarter page itself.
5. **Write the hub record** `source-of-truth/proposals/<quarter>/<initiative-id>.md` from `_template.md`, and add a row to the queue table in `source-of-truth/README.md`. Open a pull request titled `SoT <quarter>: <initiative title>`, with the branch link and screenshots in the body. Then post nothing else. The owner is notified by the pull request (or by Monday, if the team links it).
6. Set `sot: proposed` in the initiative brief.

End with the work report from `context/standards/work-report.md`. Under *Needs a human*: "Source-of-truth owner to review the branch and the PR".
