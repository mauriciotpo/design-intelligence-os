# Context map

Everything an agent may need beyond `PRODUCT.md` and `DESIGN.md`. Read only what the task needs.

| Folder | What lives here | Who updates it |
|---|---|---|
| [product/](product/README.md) | Journeys, business rules, glossary, users | `product-context` skill, product owners |
| [design/](design/README.md) | Voice, recurring BCA patterns | `design-decision` and `release-learning` skills, the design team |
| [benchmarks/](benchmarks/README.md) | The three bars, scorecard, captured evidence | `benchmark` skill |
| [decisions/](decisions/README.md) | One record per decision, never rewritten | `design-decision` skill |
| [inbox/](inbox/README.md) | Raw material dropped in for the agent to digest | Anyone |

How knowledge grows: raw material goes into `inbox/`. The `product-context` skill turns it into short, linked pages here. Each release adds learnings through `release-learning`. Lines starting `GAP:` mark what we still don't know.

Standards that apply to every output: [standards/work-report.md](standards/work-report.md) , [standards/source-of-truth.md](standards/source-of-truth.md), [standards/timeline-feed.md](standards/timeline-feed.md) [standards/tool-setup.md](standards/tool-setup.md) (the agent installs its own tools) and [standards/figma-build.md](standards/figma-build.md) (how to build in Figma: handover structure, DS file conventions, placeholders, plugin pitfalls).
