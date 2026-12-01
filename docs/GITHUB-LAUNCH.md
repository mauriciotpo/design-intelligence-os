# Private GitHub launch

## Maintainer checklist

- Confirm the organization, repository owner, approved private repository URL, and intended team access. Verify repository visibility and membership before sending files.
- Review the files in the release snapshot. This repo includes internal reference links and historical design-system observations. Confirm who may receive them. Keep run output, credentials, raw research, and local dependencies outside the snapshot.
- Start the first import in an empty private repo or use an agreed import branch in an existing repo. Review existing history and branch protection first. Use a pull request for an import branch. The owner selects the accepted rollout revision after review.
- Add the approved designers and maintainers through the repository's access controls. Protect `main` and require `Verify release handoff` and maintainer review where supported. Confirm the check runs on a test PR before treating it as enforced. See the [release loop](RELEASE-LOOP.md).

## First designer pilot

1. Give one designer the private repository link and the approved revision. Ask them to follow [Designer onboarding](ONBOARDING.md) and submit a normal brief in a fresh Codex session.
2. Confirm that the session loads the repository instructions, routes the brief, runs the fixture, and records the actual methods and evidence.
3. Give another designer the feature checkpoint and ask them to locate the first unfinished check. Record the host, revision, review IDs, and any friction.
4. Run the same journey with verified SuperCharge access when available. Keep release and organizational rollout approval separate from the synthetic pilot.
