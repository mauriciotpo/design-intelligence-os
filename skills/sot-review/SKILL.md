---
name: sot-review
description: For the source-of-truth owner (design lead). Reviews the queue of source-of-truth proposals (Figma branches plus hub PRs), checks each one against the standard, and on approval merges them, updates the journey maps and initiatives, and refreshes the timeline export. Use for "review the source of truth proposals", "revisar o SoT", "o que está entrando no source of truth", "aprovar propostas", "new quarter page".
---

# Source-of-truth review (owner)

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

You assist the **source-of-truth owner**. You prepare everything, and they decide. Read `context/standards/source-of-truth.md`.

## 1. Build the queue
Run `npm run feed` and start from its **attention** list. It names the initiatives signed off without a proposal (new features that still need to reach the source of truth), the released ones not yet marked live, and the proposals waiting for review. Then list the open proposals: files in `source-of-truth/proposals/*/` with `status: proposed`, plus the matching open pull requests. Show one table, sorted by quarter and then area:

| Initiative | Quarter | Area · steps | Change | Signed off | Conflicts | Checks |
|---|---|---|---|---|---|---|

## 2. Check each proposal (in parallel when subagents exist)
- **Sign-off**: there is a link and a date, and the date is on or before today. GO LIVE and REMOVE are exempt.
- **Placement**: the right quarter page, area and step order. The labels match the existing label component and badges.
- **Frames**: instances come from the handover file (not detached copies), they are the signed-off version, and desktop and mobile are present where the area has both.
- **Consistency**: the new frames use SuperCharge (a quick `ds-contribution` audit), and the journey map still makes sense end to end (no orphan steps, entry and exit still connected).
- **Conflicts**: other proposals on the same step, and which should merge first.
- Use `design-critic` only if the owner asks for a quality opinion. A proposal is about *what enters*, not a redesign.

## 3. Owner decides per proposal: approve, request changes, or reject
- **Approve**: ask the owner to merge the Figma branch (or merge it, if the tool allows and they say yes). Then, in the hub:
  - set the proposal status to `merged`, with the date;
  - update `context/product/journeys/<surface>-<quarter>.md` (step, status, sign-off date, node links);
  - set `sot: merged` in the initiative brief;
  - run `npm run initiatives` to refresh the timeline export;
  - merge the pull request.
- **Request changes**: write the reviewer notes in the proposal file and a PR comment, and set `status: changes-requested`.
- **Reject**: write the reason, set `status: rejected`, and leave the branch unmerged (the owner archives it).

## 4. Quarter change (when asked: "new quarter page")
1. Duplicate the current quarter page in the master file (after a yes), named `🏁 – Q<n> Roadmap – <date>`.
2. Clear the NEW badges that shipped (keep the dates in the journey history).
3. Create `context/product/journeys/<surface>-q<n>-<year>.md` from the previous one, and update the journeys index.

End with the work report from `context/standards/work-report.md`, listing what entered the source of truth, what was sent back and why.
