# Quality bar: Apple and Uber

"Apple- or Uber-level" must turn into checks a reviewer can apply. These are the checks.

## What we take from Apple

| Principle | What it looks like in a BCA screen | Check |
|---|---|---|
| **Clarity** | One obvious focal point per view. Hierarchy comes from size, weight and space, not from boxes and colours. | Squint test: can you name the primary element and the primary action in 3 seconds? |
| **Deference** | UI chrome steps back so the content (the vehicle, its price, its condition) leads. | Is any border, card or colour present only for decoration? Remove it. |
| **Depth used meaningfully** | Layers (sheets, modals, drawers) express hierarchy and keep context. | Does every overlay keep the user oriented, with a clear way back? |
| **Typography carries structure** | A tight type scale with consistent rhythm. Numbers are readable at a glance. | Are there at most 4 text styles visible? Are prices and counts aligned and tabular? |
| **Motion with purpose** | Motion explains spatial change or confirms an action, and never decorates. | Can each animation be justified in one sentence? Does it respect reduced motion? |
| **Details** | Optical alignment, consistent radii, no orphaned words, no clipped text, no layout shift. | Pixel review at 1440 and 360. |

Installed skills that encode this: Emil Kowalski's `apple-design` and `emil-design-eng`, Impeccable `critique` and `polish`, and Jakub's `better-ui` and `better-typography`.

## What we take from Uber

| Principle | What it looks like in a BCA screen | Check |
|---|---|---|
| **Upfront certainty** | The total price and timing are known *before* commitment (Uber shows the fare before you request). | Is the total cost, with fees and transport, visible before any commit button? |
| **Status is always visible** | After an action, the user always knows the current state, what happens next and when. | For every async process (bid, payment, collection): is there a visible status, an ETA and a next step? |
| **One primary action** | Each screen exists to move the user one step forward. | Is there exactly one primary button? |
| **Glanceable under stress** | Works one-handed, outdoors, in a hurry. | Is it usable at 360px with large tap targets (≥44px)? Is the key info above the fold? |
| **Honest recovery** | Failures explain themselves and offer the fix. | Do error states keep user input and give the next action? |

## Anti-patterns that fail the bar

- Several primary buttons, or competing blues.
- Fees or conditions revealed only after commitment.
- Spinners with no progress or expectation of time.
- Walls of equal-weight text, or dense tables with no visual anchor.
- Generic "AI-looking" layouts: hero gradients, decorative icons, cards inside cards.
