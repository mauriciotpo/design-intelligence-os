# Product context

BCA Design Intelligence OS helps the design team spend less time rebuilding known patterns and more time on discovery, validation and impact. The primary user is a designer bringing a product problem, an existing PRD, or an unfinished feature.

## Current scope

- **Buyer Web** is the proposed first product pilot. The synthetic collection request exercises the workflow without relying on real product data.
- The fixture accepts `DEMO-42`, explains invalid input and prevents another submission in the same page session. Real eligibility, duplicate handling, customer copy, market rules and KPI baselines require product-owner evidence.
- The playbook site is the reference for the 11-stage designer journey. The executable starter has its own local CLI, fixture and verification report. See the [playbook map](docs/PLAYBOOK.md).
- The existing Buyer Web design inventory provides references for search, sales and collection in [the source registry](sources/v1.json). Treat these as design references. Released behaviour and market rules still need an owner and an approved source revision.

## Authority and feature knowledge

As-Is comes from the released journey and owner-confirmed rules, pinned to a revision and market. To-Be is an owner-approved target with acceptance criteria. Experimental work identifies its parent and isolates synthetic fixtures. A fixture cannot promote an As-Is or To-Be revision.

Maintain a private, versioned feature brief and checkpoint. Capture the audience, intended outcome, PRD revision, research observations, hypothesis, constraints, normal and boundary cases, decisions and approval. For each KPI record definition, source, owner, baseline, target and measurement window. Leave unobserved values pending and feed measured learning back into the feature record.
