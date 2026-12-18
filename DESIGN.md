---
version: alpha
name: SuperCharge
description: BCA's multi-brand design system. Calm, trustworthy, data-dense product UI on a Roboto and slate base with a single confident blue for action.
colors:
  primary: "#0074DE"
  primary-hover: "#00529E"
  on-primary: "#FFFFFF"
  focus-ring: "#278AE3"
  text-primary: "#0F172A"
  text-secondary: "#334155"
  text-tertiary: "#64748B"
  fg-quaternary: "#94A3B8"
  bg-primary: "#FFFFFF"
  bg-secondary: "#F8FAFC"
  border-primary: "#CBD5E1"
  border-secondary: "#E2E8F0"
  brand:
    "50": "#F5FAFF"
    "100": "#E8F4FE"
    "200": "#D2E8FB"
    "300": "#A8D1F5"
    "400": "#6CB0ED"
    "500": "#278AE3"
    "600": "#0074DE"
    "700": "#00529E"
    "800": "#003E76"
    "900": "#002B52"
    "950": "#001F3C"
typography:
  display-xl:
    fontFamily: Roboto
    fontSize: 60px
    fontWeight: 600
    lineHeight: 72px
    letterSpacing: -0.02em
  display-xs:
    fontFamily: Roboto
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
  text-xl:
    fontFamily: Roboto
    fontSize: 20px
    fontWeight: 400
    lineHeight: 30px
  text-lg:
    fontFamily: Roboto
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
  text-md:
    fontFamily: Roboto
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  text-sm:
    fontFamily: Roboto
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  text-xs:
    fontFamily: Roboto
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
rounded:
  sm: 6px
  md: 8px
  xl: 12px
  3xl: 20px
  full: 9999px
spacing:
  none: 0px
  xxs: 2px
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  2xl: 20px
  3xl: 24px
  4xl: 32px
  5xl: 40px
  6xl: 48px
  7xl: 64px
  8xl: 80px
  9xl: 96px
  10xl: 128px
  11xl: 160px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.text-sm}"
    rounded: "{rounded.md}"
    height: 40px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.bg-primary}"
    textColor: "{colors.text-secondary}"
    borderColor: "{colors.border-primary}"
    rounded: "{rounded.md}"
    height: 40px
---

# SuperCharge design context

> The tokens above were read from the SuperCharge Figma library (variables collections *1. Color modes*, *2. Radius* and *3. Spacing*) on 2026-12-07. Figma is the source for values. Released code packages are the source for what can actually ship. Lines marked `GAP:` still need confirmation.

## Overview

SuperCharge is a white-label system. One component library serves several brands through theme libraries. The Figma libraries observed include *White label* (BCA, Hertz, BYD modes) and brand foundations for Alphabet, Arval/Leasys and Supreme Wheels. **Default to the BCA theme** unless the brief names another brand.

The system grew from the Untitled UI kit, so its naming (`text-sm`, `bg-brand-solid`, `fg-quaternary`, `Hierarchy=Primary`) follows Untitled UI conventions. When unsure about a name, the Untitled UI convention is a good first guess, but always confirm it in the library.

Personality: **calm, trustworthy, efficient.** Buyers make expensive decisions quickly, so the UI must feel precise and honest rather than flashy.

Sources:
- Figma library: [Super Charge DS](https://www.figma.com/design/pn269cUvy7p0SX2tRzltQQ/Super-Charge-DS). The pages are *Foundations* (Colors `1023:36350`, Typography `18:1951`, Spacing, radius & grids `5245:372829`), *Base components*, *Application components* and *Utility → Design annotations* (`1054:557`).
- Storybook: [catalog](https://d3q2zkirl4yn2c.cloudfront.net/?path=/story/catalog--overview), with the theme contracts, spacing, radius and typography docs linked from its *Foundations* section.
- GAP: Released package names and versions (`@bca/supercharge-ui-core`, `-web`, `-icons`) and whether Code Connect is set up.

## Colors

- **Text** uses the slate ramp: `text-primary` (#0F172A) for headings and key values, `text-secondary` (#334155) for body, `text-tertiary` (#64748B) for metadata. Never put tertiary text on anything darker than `bg-secondary`.
- **Action** uses one blue: `bg-brand-solid` (#0074DE), with `#00529E` on hover. Use only one solid-blue primary action per view.
- **Surfaces**: `bg-primary` (white) for cards and inputs, and `bg-secondary` (#F8FAFC) for page backgrounds and grouped areas. Borders are `border-secondary` (#E2E8F0) for dividers and `border-primary` (#CBD5E1) for inputs and secondary buttons.
- **Status** colours come from the semantic `*-error-*`, `*-warning-*` and `*-success-*` tokens. Never use a raw palette colour for status. GAP: record the resolved values.
- The full primitive palette (Red, Orange, Amber, Green, Sky, Indigo and others) exists for data visualisation and utility badges only (`Component colors/Utility/*`).

## Typography

- Use **Roboto** for both display and body.
- Body copy is `text-md` (16/24). Dense tables and metadata use `text-sm` (14/20), and captions use `text-xs` (12/18).
- Use Semibold (600) for headings and buttons, Medium (500) for labels, and Regular (400) for body. Display styles use −2% letter-spacing.
- Keep paragraphs at most 720px wide (`paragraph-max-width`).
- GAP: confirm the display-sm/md/lg/2xl sizes (Untitled UI defaults are 30/38, 36/44, 48/60 and 72/90).

## Layout

- Spacing follows the token scale above. Do not use values off the scale.
- The desktop container is 1280px max with 32px padding. Mobile padding is 16px.
- Layout widths available: 320, 384, 480, 560, 640, 768, 1024, 1280, 1440, 1600 and 1920.
- Test at 1440 (desktop), 768 (tablet) and 360 (narrow mobile, which is also our German stress-test width).

## Elevation & Depth

- `shadow-xs` (0 1px 2px rgba(0,0,0,.05)) is the default for buttons and inputs. Primary buttons add the *skeuomorphic* inner shadow (`shadow-xs-skeuomorphic`).
- Focus ring: a 2px white gap plus a 4px `#278AE3` ring (`focus-ring`). Every interactive element must show it on keyboard focus.

## Shapes

- `radius-md` (8px) for buttons and inputs, `radius-xl` (12px) for cards, `radius-3xl` (20px) for large containers and modals, and `radius-full` for pills and avatars.
- GAP: confirm `radius-xxs/xs/lg/2xl/4xl` (Untitled UI defaults are 2/4/10/16/24).

## Motion & Micro-interaction

SuperCharge has no motion tokens yet. Until it does, use these defaults:
- Micro-interactions (hover, press, toggle): 150–200ms, ease-out.
- Surfaces entering (menus, toasts, drawers): 200–300ms, ease-out. They exit faster than they enter.
- No motion that only decorates. Always respect `prefers-reduced-motion`.

## Voice & Content Strategy

Be plain, specific and professional, and talk buyer to buyer. Use numbers, not adjectives. State the total price, fees, the timing and the next step explicitly. See [context/design/voice.md](context/design/voice.md).

## Components

Use library components before building your own. Key components:
- **Button** (`Buttons/Button`): sizes `xs, sm, md, lg, xl`; hierarchies `Primary, Secondary, Tertiary, Link color, Link gray`; states `Default, Hover, Focused, Disabled, Loading`; `Icon only` true or false. Use **Button destructive** for irreversible actions.
- Inputs, Select, Dropdowns, Toggles, Radio groups, Checkboxes, Tags, Badges, Tooltips.
- Application components: Tables, Filters, Pagination, Modals, Slideout menus, Tabs, Progress steps, Alerts & notifications, Empty states, Loading indicators, Date pickers, File upload, Metrics, Cards.

### Which component for what

Pick by what the element looks like and does. Check this table before building, and add a row whenever a designer corrects a pick.

| You need… | Use | Not |
|---|---|---|
| A rounded pill with a country flag and a code (DE, FR) | `Badge`, Type=Pill color, Icon=Country (Flag swap); selected = Brand with `utility-brand-100` fill, `utility-brand-500` border and `utility-brand-700` text; others = Color Gray | `Filter option` (square-ish filter control) |
| A selectable option inside a filter panel, with a count | `Filter option` | `Badge` |
| A list row in a dropdown or select | `_Select menu item` | Hand-built rows |
| Placeholder while chips load | `_Chip skeleton` (proposal, Chip selectors page) | A spinner |
| A modal header or footer | `_Modal header`, `_Modal actions` | Hand-built frames |
| An error after an action fails while a modal is open | `Notification` (Error icon) on the page | `Alert` inside the modal |
| An empty search result | `Empty state` (sm) | Free text |

Recurring BCA patterns (search results, vehicle detail, bidding, checkout and collection) are documented in [context/design/patterns/](context/design/patterns/README.md).

## Do's and Don'ts

- Do show the **total cost** (price, fees, transport) before commitment.
- Do design every state: default, loading, empty, error, success, disabled and partial data.
- Do use semantic tokens (`bg-brand-solid`, `text-tertiary`) in specs, never raw hex.
- Don't detach components to restyle them. Raise a DS gap instead.
- Don't use more than one solid-blue primary button per view.
- Don't let German strings break layouts at 360px.
