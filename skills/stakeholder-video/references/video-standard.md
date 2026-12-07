# BCA video standard (v1)

## Format
- Master: **1920×1080, 30 fps, MP4 (H.264)**. Optional cuts: 1080×1080, 1080×1920.
- Length: **45–90 s**. Default 60 s. Anything over 90 s is a demo recording, not a pitch.
- Safe area: keep text 96 px from the edges (64 px for 9:16).
- File name: `YYYY-MM-<feature>-<audience>-v<N>.mp4`.

## Structure: 6 beats

| Beat | Time (60 s) | Purpose | Typical scenes |
|---|---|---|---|
| 1. Hook | 0–5 s | The outcome in one line | Title card |
| 2. Problem | 5–15 s | Today's pain, with a real number if we have one | Stat card, As-Is UI with a friction counter |
| 3. Before | 15–22 s | Show the current flow fast, so the friction is felt | UI walkthrough (sped up), step counter |
| 4. After | 22–45 s | The new flow: 2–3 key moments, cursor-driven, zoomed on what matters | UI walkthrough, focus zoom, before/after split |
| 5. Impact | 45–55 s | What changes, with numbers labelled Observed or Expected | KPI card(s) |
| 6. Ask | 55–60 s | The decision or next step we need | End card |

## Look
- Background: `bg-secondary` (#F8FAFC) or white. One accent: `#0074DE`. Text in slate (#0F172A / #334155).
- Type: Roboto. Titles 64–96 px Semibold with −2% tracking. Captions 36–44 px Medium.
- UI is shown inside a minimal browser or device frame with a 12–20 px radius and a soft shadow, never tilted more than 8°.
- Logo only on the end card.

## Motion (Apple-keynote restraint)
- Easing: ease-out for entrances, ease-in-out for camera moves. No bounce or elastic.
- Durations: UI micro-actions 200–300 ms. Zooms and camera moves 600–900 ms. Scene transitions 400–600 ms (crossfade or push). No spins, glitches or flashy wipes.
- One thing moves at a time. The cursor moves in natural curves and clicks with a subtle 150 ms press.
- Hold every readable frame long enough to read it twice (about 1 s per 4 words).

## Captions & claims
- Burned-in captions on every beat. Maximum 2 lines, maximum 42 characters per line.
- Numbers are labelled **Observed** (with source) or **Expected** (hypothesis). Never present a projection as a fact.

## Review checklist (before final render)
- [ ] The story makes sense with the sound off.
- [ ] Every UI shown exists in Figma or the build. Concepts are labelled.
- [ ] Every number is sourced or labelled Expected.
- [ ] Brand colours and type are correct. Nothing is off the palette.
- [ ] No text in unsafe areas. Nothing unreadable at 50% size.
- [ ] Total length is within the target ±5 s.
