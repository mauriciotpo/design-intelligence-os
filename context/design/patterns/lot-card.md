# Pattern: Lot card (sale catalog and search results)

- **Use when**: listing vehicles a buyer can act on (sale catalog, search results, favourites).
- **Don't use when**: showing purchased vehicles. MyBCA *My vehicles* uses a status-oriented row.
- **Built from** (SuperCharge): Card, Badge (status, grades, metadata), Favourite button, Incremental button (bid stepper), Button (primary), Action button (note edit), Country flag.
- **Figma**: [Sale catalog, Q2](https://www.figma.com/design/gtMkrU90f8M09uMAqyWrfV/DA---VS.--Source-of-truth?node-id=11024-17487) · [Q2 web flow overview](https://www.figma.com/design/gtMkrU90f8M09uMAqyWrfV/DA---VS.--Source-of-truth?node-id=11291-46057)
- **Benchmarks**: Amazon search results and buy box (price and one action on the card); eBay auction listing (time left, current bid, watchlist). See [pattern-bar.md](../../benchmarks/pattern-bar.md).
- **Decision**: GAP: no decision record yet. The design was signed off on 05 Mar and 20 May 2026.

## Anatomy (left to right)
1. **Media**: photo carousel with dots, a sale-state badge (*Accepting bids*) and a favourite toggle. Below it, a private **Note** with an edit action.
2. **Vehicle**: make and model (title), trim and year, country flag, VRN and lot number, then a metadata row (km, fuel, gearbox, power, registration date, location) and the **Cosmetic** and **Mechanical** grade chips.
3. **Sale context**: sale name, start time, channel (online or a centre), visibility (public or private).
4. **Decision panel** (right, divided): countdown, *Starting price* or *Current bid*, a converted currency line, "Incl. VAT, excl. fees", the *Price breakdown* link, then the bid stepper and **Place bid**. Fixed price shows **Buy**.

## States
Accepting bids · winning · outbid · sealed (bid placed, modify or withdraw) · fixed price · ending soon (timer turns red) · sold · withdrawn · logged out (price visible, action becomes *Log in*).
GAP: confirm the full list of states and their visual treatment.

## Do / Don't
- Do keep exactly one primary action in the decision panel.
- Do keep the total-cost path (*Price breakdown*) one click away. This is the certainty dimension of the scorecard.
- Don't hide the grades behind a click. They drive scanning.
