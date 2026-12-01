# Project start and release loop

## Start from the shared hub

Give each designer access to the private hub. They clone it, open it in their approved coding assistant, and start with a normal brief. The assistant reads `AGENTS.md`, `PRODUCT.md`, `DESIGN.md`, and the latest relevant handoffs. Record the hub commit in the project checkpoint. Use feature branches or a private project workspace for experiments and implementation. Refresh the hub before a new project or a handoff, and reconcile changed guidance against the recorded commit.

If work runs in a separate project repo, keep an approved hub checkout available as a separate workspace folder. Ask the assistant to read that folder before proposing changes. Pin the revision in the project brief and use [the checkpoint procedure](CHECKPOINT.md) to compare later. Teammates use their own approved GitHub access. A personal GitHub connection does not transfer permissions to their assistants.

## Return shipped learning to the hub

1. Give the release a named handoff owner. That owner starts a `release/<project>-<version>` branch from current hub `main`.
2. Create `releases/<project>-<version>.md` using [the release handoff template](RELEASE-HANDOFF-TEMPLATE.md). Use the same name as the release branch. Cite the exact shipped revision, behaviour change, verification and gaps, sign-offs, and follow-up. Link the [versioned product snapshot](SOURCE-OF-TRUTH.md) when a journey changes, and link approved evidence instead of copying sensitive research or exports.
3. Apply lasting product rules to `PRODUCT.md` and reusable design guidance to `DESIGN.md` in the same PR. For each file mark it updated or unchanged and explain why. Keep rejected experiments and one-off findings in the project record. Route unresolved design-system proposals to the component owner.
4. Commit the changes on the branch, then run `npm run handoff -- origin/main`. The GitHub workflow runs this check on pull requests to `main`. It rejects release branches without a new handoff, incomplete records, and context edits without an accompanying explanation.
5. Link the hub handoff PR from the actual project release checklist. Product and Design review the impact and evidence. Treat the handoff as complete after merge and record the hub merge commit in the project release. The next designer starts from the updated hub.

Ask the hub admin to protect `main` and require both a maintainer review and the `Verify release handoff` check if the GitHub plan supports it. The check verifies the structure and diff. Reviewers confirm that evidence and decisions are accurate. A hub workflow cannot detect a release in another project repo that never opens a hub PR. The project release checklist needs an owner and a link to the merged handoff to close that gap.
