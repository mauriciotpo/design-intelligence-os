# DS contribution: Terms and conditions (modal)  — status: Proposed
- Initiative: none yet (request from João Miranda, tech lead) · Requested by: Maurício (Head of Design) · DS owner: GAP: name the SuperCharge DS owner
- Figma (proposal): [branch](https://www.figma.com/design/pn269cUvy7p0SX2tRzltQQ/branch/0kBEnD2xBJyzgvZXUSHIip) → page *↳ Modals*: `Modal` Type=**Terms and conditions** (Desktop, Mobile); `_Terms country item` under *_Unpublished base components*; states as labelled frames under *Examples in use*
- Structure: **ESP UI Improvements Road Map** (node 24225:11462, "Future approach" modal). Every value is a SuperCharge component, token or style.
- Closest existing: `Modal` (Type=Checkboxes). It has no per-country blocks, versioned document links or blocking rule.
- Classification: **Compose**, and it becomes the DS pattern for blocking, per-country consent.

## Problem & usage
Blocking acceptance when **one or more countries** change their Terms and Conditions. Each country is accepted on its own, and a single button sends them all. There is no X, no Esc and no click on the overlay.
- Modal only: the full-page layout from ESP ("MVP for Spain") is the old view and is not part of the DS.

## Anatomy
1. Brand mark slot. It uses `Featured icon` (file-check-02) until SuperCharge has a Logo component (GAP).
2. Title (`Display sm/Semibold`, `Display xs` on mobile) and subtitle (`Text md/Regular`, `text-secondary`).
4. Countries: 1–3 × **`_Terms country item`**:
   - flag (instance-swap property **Country flag**) and title (text property **Title**, `Text lg/Semibold`);
   - **Version link**: `Button` sm, Link color, trailing `link-external-01`. It opens the dated version in a new tab.
   - **Confirm checkbox**: `Checkbox` sm.
5. Confirm: `Button` lg Primary. On the desktop modal it reads "Confirm my choices" and sits on the right. On mobile it is full width.

## Variants
| Property | Values |
|---|---|
| Type (in `Modal`) | Terms and conditions |
| Breakpoint | Desktop · Mobile |
| State | Pending · Partially accepted · Keyboard focus · All accepted · Submitting · Error |
| Country 2 / Country 3 | Boolean toggles: 1–3 countries (default 2) |
| `_Terms country item` State | Default · Accepted · Focused |

That makes 24 variants plus 4 item variants.

## Rule
- Each country's checkbox is **always available** (decided 2026-12-17). Opening the link is logged as evidence, not required.
- Confirm unlocks when **every visible country is ticked**. Submitting shows the Loading button. **Errors are shown on the page with the SuperCharge `Notification` (Error icon), never inside the modal**; the ticks are kept and the person retries with Confirm.
- A progress line next to Confirm ("1 of 2 confirmed") explains why Confirm is still disabled.
- No exit (no Log out): follows ESP, by Maurício's decision; Legal owns this.

## Tokens
`bg-primary`, `bg-secondary`, `radius-2xl`, `radius-none`, `Shadows/shadow-xl` (modal), `Shadows/shadow-lg` (card), `spacing-5xl` padding on desktop / `spacing-3xl` + `spacing-xl` on mobile, `spacing-3xl` between blocks, `spacing-lg` inside a block, `spacing-md` between flag and title, `width-xl`, `width-lg`, `text-primary`, `text-secondary`. **No new tokens.**

## Accessibility
- `role="alertdialog"`, `aria-modal`, labelled by the title. Each country block is a `group` named after its title.
- The link text states that it opens a new tab. A locked checkbox is `aria-describedby` the hint, and its unlock is announced.
- Focus order: link → checkbox for each country, then Confirm. Esc does nothing. Submitting: `aria-busy`. Error: `role="alert"`.

## Content
- Title "We updated our Terms and Conditions" (this fixes the "out" typo in ESP). Subtitle "You can read the updates by clicking in the links below".
- Block: "<Country> terms and conditions". Link: "Read version <version> · <date in the country's format>" (PT 20/07/2026, DE 01.12.2026). Checkbox: "I read and confirm the Terms and Conditions".
- Button "Confirm my choices". Dates and versions are samples; Legal owns the real ones.

## DS gaps found
1. No brand **Logo** component in SuperCharge (white label). The logo slot uses Featured icon for now.
2. The default `Button` variant ships with placeholder icons switched on, which is easy to miss in compositions.
3. Legal must own the versions, dates and document links for each country.

## Code notes
Props: `countries: {code, title, versionLabel, documentUrl, flag}[]`, `variant: 'modal' | 'fullscreen'`, `status: 'idle' | 'submitting' | 'error'`, `onConfirm(acceptedCodes)`. Internal state per country: `opened` and `checked`. Storybook: `Modals/TermsAndConditions` and `Modals/TermsCountryItem`. Code Connect: GAP.

## Impeccable critique (2026-12-17)
T&C 26/40 before the fixes. Fixed: F2 (progress counter), F3 (checkbox always available), F4 + F12 (shorter link with local dates), F11 (compact mobile toast). Not changed: F1 (no exit), a deliberate decision.
