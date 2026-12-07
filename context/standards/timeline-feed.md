# Timeline feed (contract with the website-timeline app)

The website timeline (Gantt, versions, feature flags, an end-to-end replica of the site per date) is a **separate app hosted on Vercel**. This repository doesn't contain it. It **feeds** it.

## The feed
`npm run feed` writes `dist/timeline-feed.json`. On every push to `main`, the **Publish timeline feed** workflow:
1. builds the feed;
2. uploads it to the GitHub release `timeline-feed` as the asset `timeline-feed.json` (always the latest);
3. if the `VERCEL_DEPLOY_HOOK` secret is set, calls it, so the Vercel app rebuilds with fresh data.

```jsonc
{
  "schema": 1,
  "generated": "2026-12-07T21:20:00Z",
  "initiatives": [ /* every initiatives/<id>/brief.md front matter */ ],
  "flags": [ { "flag": "buyer-web.free-text-search", "initiative": "free-text-search", "title": "…",
               "quarter": "FY27-Q3", "on_from": "2027-01-15", "track": "delivery", "pages": ["/search"] } ],
  "proposals": [ /* source-of-truth/proposals/** front matter, with status */ ],
  "attention": [ { "initiative": "…", "reason": "Signed off but no source-of-truth proposal yet" } ]
}
```

- **flags**: the app turns a date into flag states. A flag is on when `on_from ≤ selected date`. Stopped initiatives are excluded, and manual overrides allow what-if views.
- **attention**: what the source-of-truth owner should act on (signed off without a proposal, released but not marked live, proposals waiting for review). The app can show this as an inbox. `sot-review` lists the same items.

## Connecting the Vercel app (one-time)
1. In the app's Vercel project, create a **Deploy Hook** and save its URL as the `VERCEL_DEPLOY_HOOK` secret of this repository.
2. Give the app read access to this private repository's releases: a fine-grained GitHub token with *Contents: read*, stored as an environment variable in Vercel (for example `DI_FEED_TOKEN`). The app fetches the release asset at build time.
3. Bump `schema` when a breaking change to the feed is needed, and keep the app tolerant of unknown fields.
