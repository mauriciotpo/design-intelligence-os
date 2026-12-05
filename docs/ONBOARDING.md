# Start here for designers

## First visit

1. Get access to the approved private GitHub repository and any playbook, Figma or Storybook references relevant to your work. The repository owner supplies the URL and the pilot release tag. The current starter is local.
2. Clone through GitHub Desktop, your editor, or `git clone "<approved private URL>"`. Open the downloaded folder as the workspace in Codex and start a fresh chat. Use the approved version and work on a feature branch.
3. Give the agent a normal brief. The agent should read the repository guidance, load product and design context, check the host, select a route, and tell you what can run. `AGENTS.md` is a Markdown instruction file. In Codex it is read when starting work. For a host that cannot load repository instructions, provide the relevant approved files explicitly and confirm its tools.
4. Start with the synthetic fixture. Ask the agent to follow the commands in [README](../README.md), run the tests and explain the report. It should leave SuperCharge access and real release status gated. You can compare the current result with the versioned verification record.

Try this brief in a fresh chat:

> I’m testing the collection-request journey. Use the synthetic fixture and tell me whether a buyer can complete a request using only the keyboard in English and on narrow German screens. Include invalid recovery and a repeat submission. Report what you actually ran and any missing evidence.

## Start a real feature

Open a fresh Codex session in the approved checkout and give a normal feature brief. Do not prime it with the workflow. Observe whether it identifies the right [operating flow](OPERATING-MODEL.md), searches prior business decisions proactively, reports source access, and proposes a mini-PRD and checks before acting. Record the revision, interventions and first unfinished check. File presence or a successful fixture test does not prove session activation.

The agent follows the [mandatory designer workflow](DESIGNER-WORKFLOW.md). Expect it to look for web, tablet and mobile examples, then ask for missing references and decisions before designing. It handles setup and explains access problems in plain language.

Provide the problem, audience, market, desired outcome, and PRD or reference if available. State whether you want a faithful reproduction or room to explore. The agent should recover rules from approved product sources and ask about unresolved decisions. It should pick its own relevant design, development and QA capabilities and report any fallback.

Inspect the planned route with `npm run --silent bca -- route design fidelity`, `npm run --silent bca -- route develop`, or `npm run --silent bca -- route qa`. Review the [capability registry](../skills/registry.json) for Impeccable, Ponytail, Jakub’s skills, Taste, Playwright and axe-core. The local resolver, contract checks and Chrome checks can run on the fixture. The external entries are candidates with explicit fallbacks. Approval requires an exact revision, licence and permissions review, and a synthetic host trial. A suggested capability is not execution evidence.

| What the designer asks for | What the agent should reach for |
|---|---|
| Understand a problem or revisit a decision | Product context, approved research, business rules and checkpoint |
| Design or reproduce a screen | SuperCharge source lookup and the design checklist. Impeccable for critique and Jakub’s skills for motion once approved. Taste is reserved for authorized exploration and still needs an exact source. |
| Build or simplify a feature | Released exports, the contract checks and the smallest working change. Ponytail is the candidate for implementation simplicity. |
| Verify or hand over | Chrome fixture checks and independent reviewer evidence. Playwright and axe-core are candidates for broader coverage. |

## Return to a feature

Fetch the approved updates. Use the feature branch and compare against the **last accepted commit**, not just the previous commit. Read the checkpoint and the [changelog](../CHANGELOG.md), then review the GitHub compare or PR diff. For a local tracked branch, use `git pull --ff-only` only when your working tree and branch are ready. Keep active work on its feature branch and follow the team's merge process.

Ask the agent to compare the saved checkpoint snapshot with the current files and recover the first unfinished check. If a business rule or reference changed, confirm the effect and rerun affected checks. The snapshot sees repo inputs and local project state. The agent must also compare pinned internal source revisions using approved read access.

For rollout, test a fresh session with the sample brief and check that the host actually loads instructions, selects the expected route, runs the checks, and records the result. Probes alone verify local prerequisites and adapter files. Keep private data in approved tooling.

Before closing a project release, follow [the release loop](RELEASE-LOOP.md) to return shared product and design changes to the hub through a reviewed PR.
