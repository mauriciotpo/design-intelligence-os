# DS contribution: Chip selector (first use: country switcher)  — status: Proposed
- Initiative: none yet (request from João Miranda, tech lead) · Requested by: Maurício (Head of Design) · DS owner: GAP: name the SuperCharge DS owner
- Figma (proposal): [branch "DS · Country selector + Terms & conditions"](https://www.figma.com/design/pn269cUvy7p0SX2tRzltQQ/branch/0kBEnD2xBJyzgvZXUSHIip) → new page *↳ Chip selectors* (Base components, after *↳ Button groups*): DS headers, `_Chip skeleton` under *_Unpublished base components*, `Chip selector` with state labels, and *Examples in use* (Hero)
- Reference: Hero of the EU CMS (`3ioETrBChVLsAn2B7CzIiV`, node 1168:9684) and the homepage prototype (bcahomepage.vercel.app: "+" expands the chips; selecting a country isn't built in the prototype yet).
- Chips: `Badge` (Size md, Type=Pill color, Icon=Country with Flag swap). Selected = Color Brand **with overrides by Maurício (2026-12-17): fill `utility-brand-100`, border `utility-brand-500`, text `utility-brand-700`**; others = Color Gray (neutral 50/200/700). Container: `bg-brand-secondary`. *(First version wrongly used `Filter option`; corrected after review.)*
- Closest existing for the group: Nothing groups chips with an expand/collapse toggle. It is not a `Select` or a dropdown (the options stay visible in place), and not a modal.
- Classification: **Compose** (Filter option + Button), and it becomes a new reusable pattern.

## Why "Chip selector"
It is a single-choice group of chips (a "choice chip" group) that shows a few options and expands in place to show all. "Chip selector" says what it is without tying it to countries, so the same component can serve brands, makes or sale types later.

## Problem & usage
- Switch the **country version** of the site from the Hero and the site header. Picking a chip reloads the country site. The **language follows the country default**, and its code updates in the header globe (for example PT → DE).
- Use it for 4–15 options. With more than 15, or for filtering, use `Select` or `Filter option` in a filter panel.
- Journeys: Buyer Web logged out (Hero), Buyer Web header, White label (multi-country partners).

## Anatomy
1. Label "Countries:" (`Text sm/Medium`, `text-secondary`)
2. Chips: `Badge` md, Pill color, Icon=Country (flag via Flag swap), label is the ISO code. Selected = Color Brand.
3. Toggle: `Buttons/Button` (sm, Tertiary, Icon only) that switches between `plus` and `minus` ("×" read as "remove").
4. Container: `bg-brand-secondary`, `radius-xl`, wraps.

## Variants · States
| Property | Values |
|---|---|
| Breakpoint | Desktop (collapsed: 4 chips; expanded: `width-lg`, wraps) · Mobile (343, collapsed: 3 chips) |
| State | Collapsed · Expanded · Keyboard focus (focus ring on the chip + `Tooltip` with the full country name) · Loading (`_Chip skeleton` × 4 / 3, pulsing; toggle disabled) · Error (current country only + "Other countries unavailable right now" + "Try again") |

Selected vs unselected comes from the Badge color. `_Chip skeleton` is a new unpublished base component (pill, Badge height, bg-tertiary ↔ bg-quaternary pulse, 600 ms loop).

## Motion
- Expand: Smart Animate, ease-out, 280 ms. The container grows and the new chips roll in row by row.
- Collapse: ease-out, 200 ms; it exits faster than it enters (DESIGN.md motion defaults, since there are no motion tokens yet).
- Wired in the Figma prototype on the toggle. With `prefers-reduced-motion`, it switches instantly.

## Tokens
`bg-brand-secondary`, `radius-xl`, `spacing-xs` / `spacing-md` padding, `spacing-sm` gap and row gap, `width-lg`, `text-secondary`, `text-tertiary`. The chips and the toggle bring their own tokens. **No new tokens.**

## Accessibility
- Group: `role="radiogroup"`, `aria-label="Country"`. Chips: `role="radio"` with `aria-checked`. The accessible name is the full country name ("Germany"), not the code. Flags are decorative.
- Keyboard: arrows move between chips and Space/Enter selects. The toggle is a button with `aria-expanded` and `aria-controls`, labelled "Show more countries" / "Show fewer countries". Focus stays on the toggle after it expands.
- Announce the change of site/country, because the page reloads.

## Content
- Label "Countries:". Chip labels are ISO codes in market order: DE, FR, ES, PT, IT, NL, BE, PL, SE, UK.
- Error: "Other countries unavailable right now".
- German at 360px: "Länder:" fits and the chips wrap.
- *Assumption: Belgium opens in Nederlands; the header switches to Français.*

## DS gaps found
1. `Badge` has no interactive states (hover, focus ring) and no stronger selected style (every Pill color has the same light fill). Proposal: Badge `Selected` (Brand solid) and `Focused`. Until then the focus ring is an effect override on the instance (it needs clip content for the spread to show).
2. No skeleton component in SuperCharge: `_Chip skeleton` proposed.
3. Selecting a chip isn't wired in the prototype (it would need one variant per country); the behaviour is documented above.

## Code notes
Props: `options: {value, label, ariaLabel, icon}[]`, `value`, `onChange(value)`, `collapsedCount` (4 desktop / 3 mobile), `label`, `status: 'idle' | 'loading' | 'error'`. Storybook: `Base/ChipSelector`, with a `CountrySwitcher` story. Code Connect: GAP.

## Impeccable critique (2026-12-17)
Chips 24/36 before the fixes. Fixed: F5 (visible focus), F6 (Tooltip with the full name), F8 (`minus` to collapse), F9 (Try again), F10 (skeleton border). F7 resolved with Maurício's selected treatment (brand-100 fill, brand-500 border ≈3:1 non-text contrast, brand-700 text). Proposal: turn it into a Badge `Selected` variant so it is not an override.
