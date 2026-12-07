# Product context

> The one-page summary every session reads. Deeper material is in [context/product/](context/product/README.md).
> Lines marked `GAP:` are knowledge we still need. The `product-context` skill fills them. `npm run validate` counts them.

## What BCA builds

BCA runs a B2B used-vehicle marketplace. Professional buyers (dealers and traders) find, evaluate, buy and collect vehicles that sellers remarket through BCA.

Observed in the designs: sales from vendors such as leasing companies, at physical centres (for example BCA Madrid) and online; prices shown with VAT and currency conversion; cross-border buying ("Buy in Europe").

GAP: Confirm the one-sentence positioning, the markets in scope and the business model (fees, auction and buy-now mix) with the product lead.

## Products and surfaces

| Surface | Who uses it | Status in this repo |
|---|---|---|
| **Buyer Web** | Professional buyers, logged out (discover public sales) and logged in (bid and buy) | Q2 2026 end-to-end map in [buyer-web-q2-2026.md](context/product/journeys/buyer-web-q2-2026.md) |
| **Buyer App** | Professional buyers on mobile | Q2 2026 map in [buyer-app-q2-2026.md](context/product/journeys/buyer-app-q2-2026.md) |
| **MyBCA** | Logged-in buyers: purchases, documents, transport, claims | Part of the Buyer Web map |
| **Vendor portal** | Sellers: their vehicles, documents and process history | New in Q2 |
| **White label** | Partner brands (for example BYD) on SuperCharge | Buyer and admin flows in the Figma source of truth |
| SuperCharge design system | Designers and engineers across BCA brands | Tokens and components are in [DESIGN.md](DESIGN.md) |

Sale types buyers meet: **open auction** (with max bid), **xBid**, **fixed price**, **sealed bid** and **Live Online**. See the [glossary](context/product/glossary.md).

GAP: An owner for each surface, and the admin and back-office tools.

## Primary users

- **Professional buyer**: buys stock to resell. Cares about the right car, a fair total price, trust in the condition report, speed, and logistics that just work.

GAP: Add segments (independent dealer, franchise group, exporter…), their volumes and their top three jobs. Link the research.

## What "good" means for us

Our quality ambition is Apple or Uber clarity. Our pattern vocabulary is what buyers already know from Amazon, eBay and Zillow. Our competitive floor is AUTO1. See [context/benchmarks/](context/benchmarks/README.md).

## Metrics we steer by

| KPI | Definition | Baseline | Target | Owner | Source |
|---|---|---|---|---|---|
| GAP: | | | | | |

For every KPI, record its definition, source, owner, baseline, target and measurement window. Leave unknown values as `GAP:` and never invent numbers.

## Knowledge sources the agent can use

- Decisions so far: [context/decisions/](context/decisions/README.md)
- Release learnings: [releases/](releases/README.md)
- Glossary: [context/product/glossary.md](context/product/glossary.md)
