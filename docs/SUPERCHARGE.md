# SuperCharge design system: page composition guide

This guide tells an agent or designer how SuperCharge is organised and how to compose a product page from it. It records **observations** from a read-only review of the Figma library and the public Storybook index on 2026-12-05. It does not verify package exports, released versions or Figma–code parity. Every mapping below stays `unverified` or `design-only` in [the source registry](../sources/v1.json) until those checks pass, as [the policy](../policies/v1.md) requires.

## Sources and how they relate

| Source | What it is | What it can establish |
|---|---|---|
| Figma file *Super-Charge-DS* (`pn269cUvy7p0SX2tRzltQQ`), team library **Super Charge DS** | Design intent. Foundations, base components, application components, page examples and marketing sections. Library assets last updated 2026-10-23. | Component names, variant axes, states, token names and usage notes. Not runnable behaviour. |
| Storybook (`d3q2zkirl4yn2c.cloudfront.net`, index v5) | Documented React components and foundations. | Story IDs, documented props and states, theme contracts. Not the released package version. |
| Released package exports | Executable behaviour. | Nothing yet. Registry access and versions are unverified, so the SuperCharge gate stays at `source-access`. |

The Figma file is built on a commercial UI kit structure (Untitled UI naming: `bg-primary`, `text-tertiary`, `Size=md, Hierarchy=Primary, State=Default`). Kit example pages (dashboards, marketing pages, blog, pricing) show composition patterns. They are not approved BCA product screens. Use them as layout references only, and take content, copy and business rules from the product source of truth.

## Foundations

Use semantic tokens in designs and code. Use primitive colour scales (`brand-*`, `neutral-*`, `red-*`, `yellow-*`, `green-*`) only through the semantic layer. All tokens have light and dark mode values.

### Colour roles

| Group | Tokens | Use |
|---|---|---|
| Text | `text-primary`, `text-secondary`, `text-tertiary`, `text-quaternary`, `text-placeholder`, `text-white`, `*_hover`, `*_on-brand` | Headings use primary; labels and section headings use secondary; body and supporting text use tertiary. Placeholder is `neutral-500` for contrast. |
| Brand text | `text-brand-primary`, `text-brand-secondary(_hover)`, `text-brand-tertiary(_alt)` | Accented headings, link buttons, metric numbers. |
| Status text | `text-error-primary`, `text-warning-primary`, `text-success-primary` | Field errors and status messages. |
| Background | `bg-primary` (white), `bg-primary_alt`, `bg-primary_hover`, `bg-primary-solid`, `bg-secondary(_alt, _hover)`, `bg-secondary-solid`, `bg-tertiary`, `bg-quaternary`, `bg-overlay` | Page and card surfaces, section contrast, hover states, modal overlays. `bg-primary-solid` is the dark surface used by tooltips. |
| Brand background | `bg-brand-primary(_alt)`, `bg-brand-secondary`, `bg-brand-solid(_hover)`, `bg-brand-section(_subtle)` | Featured icons, toggles, active tabs, brand-coloured sections. |
| Status background | `bg-{error,warning,success}-{primary,secondary,solid}`, `bg-error-solid_hover` | Alerts, destructive buttons, featured icons. |
| Border | `border-primary`, `border-secondary(_alt)`, `border-tertiary`, `border-brand(_alt)`, `border-error(_subtle)` | Primary for inputs, button groups and checkboxes. Secondary is the default for cards, tables and dividers. Brand marks active or focused fields. |
| Foreground | `fg-primary` … `fg-quaternary(_hover)`, `fg-white`, `fg-brand-primary(_alt)`, `fg-brand-secondary(_alt)`, `fg-{error,warning,success}-{primary,secondary}` | Icons and other non-text marks. Quaternary is the default for icons inside buttons and inputs. |

### Typography

Roboto, weights Regular 400, Medium 500, Semibold 600, Bold 700. Styles are named `<Role>/<Weight>`, for example `Text md/Regular`.

Sizes come from the Figma *Typography* page. The use column is a starting suggestion, not a documented rule.

| Style | Size / line height | Suggested use |
|---|---|---|
| Display 2xl | 72 / 90, −2% | Marketing hero only |
| Display xl | 60 / 72, −2% | Marketing hero only |
| Display lg | 48 / 60, −2% | Landing headings |
| Display md | 36 / 44, −2% | Large section headings |
| Display sm | 30 / 38 | Page title (desktop) |
| Display xs | 24 / 32 | Page title (mobile), modal or card title |
| Text xl | 20 / 30 | Lead paragraph |
| Text lg | 18 / 28 | Section header title |
| Text md | 16 / 24 | Body, inputs at md and lg |
| Text sm | 14 / 20 | Labels, table cells, buttons at sm and md, hints |
| Text xs | 12 / 18 | Table headers, badges, captions |

### Spacing, radius and widths

| Scale | Values |
|---|---|
| Spacing | `spacing-none` 0, `xxs` 2, `xs` 4, `sm` 6, `md` 8, `lg` 12, `xl` 16, `2xl` 20, `3xl` 24, `4xl` 32, `5xl` 40, `6xl` 48, `7xl` 64, `8xl` 80, `9xl` 96, `10xl` 128, `11xl` 160 px |
| Radius | `radius-none` 0, `xxs` 2, `xs` 4, `sm` 6, `md` 8, `lg` 10, `xl` 12, `2xl` 16, `3xl` 20, `4xl` 24, `full` 9999 px |
| Widths | `width-xxs` 320, `xs` 384, `sm` 480, `md` 560, `lg` 640, `xl` 768, `2xl` 1024, `3xl` 1280, `4xl` 1440, `5xl` 1600, `6xl` 1920 px; `paragraph-max-width` for running text |
| Containers | `container-padding-mobile` 16, `container-padding-desktop` 32, `container-max-width-desktop` 1280 px |

Effects: `shadow-xs` to `shadow-3xl`, `shadow-xs-skeuomorphic` for buttons and tabs, and focus rings `focus-ring-shadow-xs/sm` and `focus-ring-error-shadow-xs` for components that also carry a shadow.

### Grid and breakpoints

| Breakpoint | Frame | Grid |
|---|---|---|
| Desktop | 1440 | 1280 container, 12 columns, 32 px gutters, 32 px side padding, 1216 px content |
| Tablet | 768 | Not read in this review. See *Grid layouts* (`5245:373008`). |
| Mobile | 375 | Not read in this review. Container padding is 16 px. See *Grid layouts* (`5245:373008`). |

Container grids of 12, 6, 5, 3 and 2 auto columns are provided for card and section layouts. Storybook documents breakpoints and widths in `foundations-grid--breakpoints` and `foundations-grid--widths`. Compare its values with Figma before relying on either.

## Anatomy of an application page

The Figma example "Desktop" frame on *Spacing, radius & grids* shows the reference shell:

1. **App shell.** `Sidebar navigation` (280 px desktop, collapses to a 56 px top bar on mobile) or `Header navigation` (64 px simple, 128 px dual-tier). The main column is 1160 px next to a 280 px sidebar on a 1440 frame.
2. **Page header.** `Page header` component set: `Simple`, `Simple + Toggle`, `Avatar`, `Banner simple`, `Banner avatar` and centred banners, each at Desktop and Mobile. It holds the page title, supporting text and optional actions. Read the exact type styles from the component.
3. **Sections.** The example stacks the header and sections with 32 px (`spacing-4xl`) between them. Start each section with a component from *Section headers* (`190:4871`) rather than a hand-built title row.
4. **Content blocks.** Cards with `Card header`, tables, metrics and forms. The token notes describe cards and tables with `border-secondary` on a `bg-primary` surface. Take the radius and shadow from the *Cards* page (`15040:552604`) rather than assuming them.
5. **Feedback layers.** `Alert` (floating or full-width), `Notification` (toast), `Modal` with `bg-overlay`, `Slideout menu`, `Tooltip`.

On mobile, use 16 px container padding, stack columns and swap desktop variants for their `Breakpoint=Mobile` pair. Most application components publish both.

## Component inventory

Status uses the policy terms. **Documented (unverified)** means Storybook documents a component and Figma has a matching set, but no released export or parity check exists. **Design-only** means Figma has it and Storybook does not. A design-only component may inform an approved experiment. It cannot resolve a package import and needs a contribution proposal before use in production.

### Base components

| Component | Figma set (node) | Variant axes observed | Storybook | Status |
|---|---|---|---|---|
| Button | `Buttons/Button` (`3287:427074`) | Size xs–xl; Hierarchy Primary, Secondary, Tertiary, Link color, Link gray; State Default, Hover, Focused, Disabled, Loading; Icon only | `web-base-button--docs` | Documented (unverified) |
| Destructive button | `Buttons/Button destructive` (`6218:85578`) | Same axes; Hierarchy Primary, Secondary, Tertiary, Link | not documented | Design-only |
| Utility / close buttons | `Buttons/Button utility` (`8003:526508`), `Buttons/Button close X` (`2763:420129`) | Size, Hierarchy or Dark background, State | not documented | Design-only |
| Input field | `Input field` (`1090:57817`) | Size sm, md, lg; Type Default, Password, Date and time, Leading/Trailing dropdown, Leading text, Trailing button, Payment, Tags, Number counter, OTP, File upload; Destructive; State Placeholder, Filled, Focused, Disabled | `web-base-input--docs` (Default, Error, Description, Required, Disabled) | Documented (unverified) for Type Default only |
| Textarea | `Textarea input field` (`1238:278`) | Size sm, md; Type Default, Tags; Destructive; State | `web-base-textarea--docs` | Documented (unverified) |
| Verification code | `Verification code input field` (`1106:66757`) | Size; Digits 4, 6 | not documented | Design-only |
| Select | `Select` (`3281:377673`) | Size sm, md, lg; Type Default, Icon/Avatar/Dot leading, Search, Tags; State Placeholder, Default, Focused, Open, Disabled | `web-base-select--docs` | Documented (unverified) |
| Multi-select | `Multi-select` (`12206:577041`) | Size; State Default, Active, Focused, Open, Search empty, Disabled | `web-base-multiselect--docs` | Documented (unverified) |
| Dropdown menu | `Dropdown menu` (`3281:383083`), `Context menu` (`11547:540792`) | Trigger type, Open | not documented | Design-only |
| Checkbox and radio | `Checkbox` (`1097:63652`) | Checked, Indeterminate, Size sm, md, Type Checkbox, Radio, Text, State | not documented | Design-only |
| Toggle | *Toggles* page (`1102:4631`) | see page | `web-base-toggle--docs` | Documented (unverified) |
| Badge | `Badge` (`1046:3819`), `Badge group` (`1046:8088`) | Size sm–lg; Type Badge color, Badge modern, Pill color; Icon; 12 colours | `web-base-badge--docs` (tones, sizes) | Documented (unverified); colour set needs mapping to Storybook tones |
| Avatar | *Avatars* page (`18:1350`) | see page | `web-base-avatar--docs` | Documented (unverified) |
| Tooltip | *Tooltips* page (`1052:485`) | Title only or title with supporting text; arrow on every side; `bg-primary-solid` | not documented | Design-only |
| Tags, sliders, radio groups, button groups, text editors, video players | pages `3306:403749`, `1086:1423`, `122:3484`, `16:399`, `9291:557994`, `9316:559159` | see pages | not documented | Design-only |
| Icon | *Icons / WIP* (`3463:407484`), *Misc icons* | Icon library still marked WIP in Figma | `web-icon--docs`, `foundations-icons--catalog` | Documented (unverified); use the Storybook catalogue for names |
| Logo, Powered by BCA | *Logos* (`1083:118533`) | — | `web-components-logo--docs`, `web-components-poweredbybca--docs` | Documented (unverified) |

### Layout and application components

| Component | Figma set (node) | Variant axes observed | Storybook | Status |
|---|---|---|---|---|
| Header (layout) | `Header navigation` (`1207:1678`) | Type Simple, Dual-tier, Tabs, Centered; Mobile open; Breakpoint | `web-components-header--docs` (Default, With actions, Layout contract) | Documented (unverified); compare the Storybook contract with the Figma types |
| Footer | *Footers* page (`278:13503`) | — | `web-components-footer--docs` | Documented (unverified) |
| Box | — | — | `web-base-box--docs` (Default, Card, Flex row) | Documented (unverified); code-only layout primitive |
| Sidebar navigation | `Sidebar navigation` (`1158:90768`) | Type Simple, Dual-tier, Slim, Sections dividers, Sections subheadings; Open; Breakpoint | not documented | Design-only |
| Page header | `Page header` (`1239:122640`) | Style Simple, Simple + Toggle, Avatar, Banner simple, Banner avatar, centred banners; Breakpoint | not documented | Design-only |
| Section header, card header, breadcrumbs, content dividers | pages `190:4871`, `223:8525`, `43:3087`, `780:0` | see pages | not documented | Design-only |
| Tabs | `Horizontal tabs` (`1118:69893`), `Vertical tabs` (`1397:9880`) | Type Button brand, Button gray, Button border, Button minimal, Underline, Line; Size sm, md; Full width; Breakpoint | not documented | Design-only |
| Table | `Table` (`1227:110587`), `Table cell` (`1222:107305`), `Table header cell` (`1221:107933`) | Cell types Text, Avatar, Badge, Badges multiple, Trend, Progress bar, Select, Action buttons, Action icons, Action dropdown; Size sm, md; Dividers line or alternating fills; Breakpoint | not documented | Design-only |
| Pagination, filters, empty state, loading indicators | pages `225:7288`, `12206:572286`, `1172:31`, `1172:32` | see pages | not documented | Design-only |
| Modal | `Modal` (`4057:415205`) with `_Modal header` and `_Modal actions` | 50+ types including Stacked left aligned, Horizontal, Warning, Destructive, Input field, Dropdown, Checkboxes, Form 01/02; Breakpoint | not documented | Design-only |
| Alert and notification | `Alert` (`1130:81134`), `Notification` (`1135:618`) | Alert Color Default, Brand, Gray, Error, Warning, Success, Size Floating or Full-width; Notification type; Breakpoint | not documented | Design-only |
| Cards, metrics, progress steps, date pickers, file upload, slideout menus, command menus, charts | see the *Application components* pages | — | not documented | Design-only |

Storybook also documents foundations and theming that Figma expresses as variables: `foundations-color-tokens--docs`, `foundations-typography--docs`, `foundations-spacing--spacing-scale`, `foundations-radius--docs`, `foundations-shadows--docs`, `foundations-contracts--theme-contracts` and `web-themeprovider-neutral-contract--overview` (`SuperChargeProvider`). Check token names and values against Figma before treating any mapping as verified.

## Compose a page

1. **Pin the reference.** Name the product journey snapshot and the exact Figma frame or node. Without one, the work is exploration and needs authorisation.
2. **Choose the shell.** Sidebar or header navigation, then the page header style. Record both as Figma nodes.
3. **List each section and its components.** For every component, record the Figma set and variant, the Storybook story and the registry status. A design-only item needs a contribution proposal (`npm run bca -- propose`) and blocks production integration.
4. **Apply tokens, not values.** Use semantic colours, the spacing scale, radius tokens and type styles. Flag any value with no token.
5. **Cover states.** For every interactive component: default, hover, focused, disabled, loading, error and empty, plus the boundary cases from the product rules. Use the component's own `State` variants where they exist.
6. **Cover breakpoints.** Desktop 1440 and mobile 375 at minimum, using `Breakpoint=Mobile` variants and 16 px container padding. Stress localised copy at narrow widths, as in [the design checklist](../DESIGN.md).
7. **Hand over.** List the components used with their status, open contribution proposals, tokens, states and breakpoints checked, and what stays unverified.

### Recipes

| Page type | Typical structure |
|---|---|
| List or management page | Shell → Page header (Simple, with primary action) → Filters bar or tabs → Table inside a card with Card header and Pagination → Empty state for no results and no data → Dropdown or modal for row actions |
| Form page | Shell → Page header → sections with section headers → Input, Select, Textarea, Checkbox or Toggle at one size → button group right-aligned (Secondary then Primary) → inline errors with `text-error-primary` and `border-error` |
| Detail page | Shell → Page header (Avatar or Banner) → Horizontal tabs (Underline) → cards with metrics, tables and activity |
| Settings page | Shell → Page header → vertical or horizontal tabs → form sections with a label column and a field column on desktop, stacked on mobile |
| Confirmation and destructive actions | Modal (Stacked left aligned or Destructive) with `_Modal actions` and a featured icon; Alert for persistent status; Notification for transient feedback |

## Known gaps

- No released package version, exports or types are verified. Storybook documents about 14 components, and the Figma library publishes many more.
- Figma–Storybook value parity is unchecked for tokens, Button, Input, Select, Badge and Grid.
- Badge colours in Figma (12) and Storybook tones need an explicit mapping.
- Tooltip, Modal, Table, Tabs, Alert, Checkbox, Page header and Sidebar navigation are design-only. Pages that need them require contribution proposals.
- The icon library is marked WIP in Figma.
- Kit example pages carry placeholder content and are not BCA product references.

## Refresh this inventory

Use the Figma MCP connector with read access to the file. List pages with `get_metadata` without a node, read a component page with `get_metadata` on its page ID and take variant axes from the symbol names, search the library with `search_design_system`, and inspect foundations with `get_screenshot`. Read the Storybook index at `/index.json` for story IDs. Record the date, then update this guide and the `supercharge` entry in `sources/v1.json` in the same reviewed PR. Reading Figma variables directly needs a layer selected in the Figma desktop app.
