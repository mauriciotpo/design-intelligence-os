---
name: ship-to-dev
description: Delivery-track playbook (dual-track agile) for handing a BCA design to engineering. Checks quality, accessibility and design-system reuse (documenting any new component for the DS team), fixes blockers, prepares the design sign-off post, builds the standard Figma handoff page, syncs the PRD and the source of truth, optionally prepares a prototype link and a stakeholder video, and produces a dev-ready summary. Use when a designer says "hand over to dev", "ready for dev", "send to engineering", "vou entregar pro dev", "fechar a entrega", "preparar o handover".
---

# Playbook: ship to dev

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

**Inputs, asked for in one message** (defaults in brackets): the Figma file or page link, the PRD link [none: draft one from the designs], the target release, the markets [current], a stakeholder video [no], and a prototype link check [yes].

## Steps

**1. Readiness, in parallel** (subagents if available, otherwise sequentially):
- `design-critic` runs `skills/design-review`.
- `accessibility-auditor` runs the a11y checks on the frames.
- `handoff-builder` runs `skills/figma-handoff` in **audit** mode against the handoff anatomy (breakpoints, states, components, naming).
- You compare the designs with the PRD: every PRD state and requirement is drawn, and copy matches. Without a PRD, extract the requirements from the designs and mark them for confirmation.

**2. Gate.** Merge the findings.
- If there are **Blockers**, show one fix list and offer to fix them in Figma (after a yes) or wait for the designer.
- Re-check only what changed, up to 2 rounds.
- Never build the handoff on top of blockers without the designer explicitly accepting the risk.

**2b. Design-system reuse.** Run `skills/ds-contribution`. Every element is Reuse, Compose, Variant gap or New. Each gap gets a contribution doc for the DS team, linked in the handoff.

**2c. Sign-off.** Run `skills/design-sign-off` to produce the sign-off post (status `🔁 Waiting Sign Off`): **one complete post per feature**, each linking to its own handover page. This is the director's final approval, after the review meetings. Build the handover once it is signed off, or earlier if the designer explicitly says to proceed in parallel. Record the decision in the work report.

**3. Build the handoff.** After a yes to write in Figma, `handoff-builder` runs `skills/figma-handoff` in **build** mode. It completes the feature's handover file (`<Feature> | Source of truth (Q<n>)`): Overview phase bands matching the PRD 07 rollout phases, Prototype, Components & Specs, Documentation links and Cover status.

**4. Prototype.** Check that the **Prototype** page covers, for desktop and mobile, the main path and each annotated scenario (no results, error, and so on). If a coded prototype is requested, use `figma-design-to-code` (Figma plugin) or Jakub `build-design` in Claude Code.

**5. Source of truth.**
- Update `initiatives/<id>/brief.md`: track `delivery`, target `release` date, `flag` key, affected `pages`, and the handoff and PRD links. The website timeline app reads these fields.
- Once signed off, run `skills/sot-update`. It prepares the master source-of-truth change as a Figma branch plus a hub PR, for the source-of-truth owner to review. **Never edit the master file directly.**
- Record the decisions made during the project with `skills/design-decision`.
- Close any GAPs answered.
- Prepare one pull request to the hub, and open it after a yes.

**6. Video (only if asked).** Run `skills/stakeholder-video`: storyboard first and approval before rendering. Rendering needs Claude Code with Cinetic (or HyperFrames).

**7. Dev-ready summary.** Paste-ready for Slack or Jira:
```
<Feature> is ready for dev — <release>
Handover: <Figma file link> · PRD: <link> · Prototype: <link>
Scope: 3 bullets · States covered: x/y · Breakpoints: 1440/768/360
Accessibility notes: … · DS gaps raised: …
Open questions (owner): …
```


## Work report
When this playbook finishes, end with the **work report** defined in `context/standards/work-report.md`: skills used (BCA and external, including the ones missing), each step with the standard it followed and why, outputs, assumptions, what needs a human, what wasn't done, hub updates and the next moment.
