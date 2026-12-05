# Feature brief: Profit Estimator

Started 2026-12-05 from the Figma reference below. Values marked `pending` are unknown and must not be invented.

## Problem and outcome

- **Problem:** before bidding, a trade buyer cannot see what a lot will really cost once VAT, fees and transport are added, or what margin is left at resale. The Q3 product map asks for this ("help the user calculate what they will pay with the transport included" before bidding; see `docs/PRODUCT-STATE.md`).
- **Audience:** logged-in professional buyers on the vehicle detail page. Example market pair: lot in Germany, delivery to Portugal.
- **Intended outcome:** buyers bid with a clearer view of total cost and margin. KPI pending.
- **Product surface:** ESP web VDP, desktop and mobile web. App and search results are out of scope for this version.

## References and authority

- **Mode:** fidelity. Reproduce the approved reference; record improvements separately.
- **Product source of truth:** pending. No snapshot exists for this feature.
- **Figma reference:** *Design Innovation Presentations* (`AF5B77RjJbFtEf9HY73Zkt`), page *Profit Estimator* (`5049:2`):
  - flow overview `5049:144` (desktop `5049:148`, mobile `5049:269`);
  - VDP desktop states `5063:3228` (enter maximum), `5062:21137` (results), `5062:21582` (customise, BCA transport on), `5062:22040` (customise, BCA transport off), tooltips `5068:30871` and `5068:30889`;
  - mobile prototype cards `5054:351`, `5054:362`, `5054:379`, `5054:408`; mobile VDP frames `5066:25583`, `5066:27223`, `5066:28341`, `5066:29524`;
  - explanation variants `5057:128`, `5057:134`, `5057:140`, `5057:146`; component sheet `5049:116`.
- **PRD or ticket:** pending.
- **Decision owner:** pending.

## Rules and states

Business rules use the Figma example values as a synthetic fixture (`prototype/fixture.json`). None is confirmed.

| Rule | Example value | Status |
|---|---|---|
| Starting bid | Current bid incl. VAT €14.900 = bid excl. VAT €11.650 + VAT €3.250 | Inferred from the explanation tooltip; VAT basis pending |
| BCA fee | €150 | pending |
| Government fees | €220 "(example)", depends on delivery country | pending |
| BCA transport | €1.200 "(example)", Germany → Portugal | pending |
| Own transport | buyer-entered, example €900 | pending |
| Estimated total cost | bid incl. VAT + BCA fee + government fees + transport | Stated in the tooltip copy |
| Resale estimate | €20.000–€22.000 "illustrative" | Source pending |
| Potential profit | resale low and high − estimated total cost | Stated in the tooltip copy |
| Storage fees | excluded for the 5-day pickup window | Stated in the copy |
| Maximum you would pay | required before anything is calculated | Its effect on the result is pending |

- **Normal journey:** open the VDP → enter the maximum → *See potential profit* → read total cost and profit → *Customise your profit estimator* → change delivery country or switch BCA transport off and enter own cost → numbers update.
- **Boundary cases:** empty or non-numeric maximum; maximum below the current bid; maximum changed after results; own transport empty or zero; country with no BCA transport; no resale estimate for the lot; loss instead of profit; loading and service error; logged-out user; the sale ends or the bid changes while the card is open.
- **Localisation and breakpoints:** English copy. Desktop 1440 and mobile 375. Number format pending owner decision.

## Components

From `npm run --silent bca -- components Input,Button,Toggle,Select,Tooltip`, 2026-12-05:

| Component | Status | Figma node | Storybook story | Action |
|---|---|---|---|---|
| Input | unverified | `1090:57817` | `web-base-input--docs` | Confirm export and version |
| Button | unverified | `3287:427074` | `web-base-button--docs` | Confirm export and version |
| Toggle | unverified | `1102:4631` | `web-base-toggle--docs` | Confirm export and version |
| Select | unverified | `3281:377673` | `web-base-select--docs` | Confirm export and version |
| Tooltip | design-only | `1052:485` | none | Contribution proposal required |

The card follows the product's own visual language rather than SuperCharge. The breakdown list, stat tiles and card shell have no registry mapping.

## Measurement

| KPI | Definition | Source | Owner | Baseline | Target | Window |
|---|---|---|---|---|---|---|
| Estimator use | Share of VDP sessions that calculate an estimate | pending | pending | pending | pending | pending |
| Bid after estimate | Share of estimates followed by a bid on the same lot | pending | pending | pending | pending | pending |

## Research and hypothesis

- **Observations:** none cited yet.
- **Hypothesis:** if trade buyers see an all-in cost and margin range before bidding, they bid with more confidence on cross-border lots, measured by bids after an estimate.
- **Constraints:** estimates are illustrative and must not read as a price promise; legal review of wording pending.

## Acceptance

- [ ] The card matches the approved Figma states at 1440 and 375 with the fixture values.
- [ ] Nothing is calculated until a maximum is entered; an empty maximum is announced and focus stays on the field.
- [ ] Total cost equals bid incl. VAT + BCA fee + government fees + transport, with BCA or own transport.
- [ ] Profit range equals resale low and high minus total cost and updates when transport changes.
- [ ] Both explanations open on hover and on keyboard focus, and close with Escape.
- [ ] Customise is a disclosure with `aria-expanded`; the transport toggle is a labelled switch.
- [ ] Every element fits the viewport with no horizontal scroll at 375.
- [ ] Owner confirms the business rules, number format and KPI before To-Be.
