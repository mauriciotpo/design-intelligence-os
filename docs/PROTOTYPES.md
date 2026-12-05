# Prototypes

A feature prototype is used for handover and for stakeholder reviews, so it always shows the feature **in its full page**, never as an isolated component.

## Rules

- **Full page in context.** Render the whole surface the feature lives on: header, page sections, the feature in its approved position, and footer. Keep the page's real responsive order on mobile.
- **Real assets.** Use the icons and images exported from the approved Figma reference and the SuperCharge font. Do not draw substitute icons. Store them in `prototype/assets/` or as SVG modules, and record the Figma node they came from.
- **Real input behaviour.** Fields behave like the product: a euro amount accepts digits only, groups thousands while typing and shows the same format as the page (for example `€15.000`).
- **Self-contained.** No requests to other hosts. A Content Security Policy blocks them, so the page works offline and on any static host.
- **Synthetic data.** Use the brief's fixture and mark it as example data.
- **Same logic as the tests.** The page runs the module that the unit tests import.

## Folder contract

```
features/<slug>/prototype/
  page.mjs      exports render(), plus the fixture and copy it uses
  assets/       images, fonts and their licences
  check.mjs     optional browser check that serves the built page over HTTP
```

## Run locally

```sh
npm run prototypes:serve        # builds dist/ and serves http://localhost:4173/<slug>/
npm run prototypes:build        # writes dist/ only
```

## Deploy to Vercel

`vercel.json` at the repository root builds every prototype into `dist/`. Either import the repository in Vercel, or deploy a local build:

```sh
npm run prototypes:build
npx vercel deploy dist          # preview URL; add --prod for production
```

Use Vercel's deployment protection or a preview link for anything that should not be public. The prototypes contain only synthetic data.

## Evidence

The browser check captures full-page screenshots for the key states and card-level screenshots for detail states, at 1440 and 375. Record the result in the feature checkpoint.
