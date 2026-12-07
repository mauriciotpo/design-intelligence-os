---
name: stakeholder-video
description: Produce a short promo, pitch or product-demo video (SaaS-style animated UI, captions, BCA look) to sell a feature or idea to stakeholders, always following BCA's video standard and storyboard. Use for "make a video", "demo video", "promo video", "animate this flow", "pitch video for stakeholders", "faz um vídeo", "vídeo para vender a ideia", "vídeo de demonstração".
---

# Stakeholder video

Every BCA video follows the same standard: [references/video-standard.md](references/video-standard.md) (format, structure, motion, typography, review). Read it first. Scenes come from [references/scene-library.md](references/scene-library.md).

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

## Engine
- **Default: HyperFrames** (HTML/CSS + GSAP → MP4). Its skills are installed with `npx skills add heygen-com/hyperframes`. It needs Node.js 22+ and FFmpeg. Load its `hyperframes` skill before writing compositions. Use its `/figma` workflow to pull frames, or `/website-to-hyperframes` for a live page.
- **Alternative: Remotion** (React), if the team already has a Remotion project. Install `remotion-dev/skills`.
- If neither is installed, or the machine can't render (no Node 22 or FFmpeg), still produce the storyboard and the assets list. Tell the user the one command needed, and stop before rendering.

## Steps

1. **Brief (2 minutes).** Ask only what's missing:
   - Audience (exec, product, sales).
   - The single message ("Collection takes 1 click instead of 6").
   - The decision you want from them.
   - Length (default 60s).
   - Real data or a hypothesis.
2. **Storyboard first.** Fill [references/storyboard-template.md](references/storyboard-template.md) using the standard 6-beat structure. Show it to the user and **wait for approval** before building. This is the cheapest place to change the story.
3. **Gather assets.**
   - UI: export the exact Figma frames via the Figma MCP (`get_screenshot` at 2x), or capture the prototype or staging site with Playwright CLI at 1920×1080.
   - Brand: colours and type from `DESIGN.md` (Roboto, `#0074DE` blue, slate text). Logo from the SuperCharge *Logos* page.
   - Numbers: only from `PRODUCT.md` or a source the user gives. Anything else is captioned as "Expected" or "Hypothesis".
4. **Build.** Create the project outside this repository (for example `~/bca-videos/YYYY-MM-<slug>/`) with the engine's init command. Compose each beat with scenes from the scene library, applying the motion rules in the standard.
5. **Preview and self-review.** Render a low-res preview and check it against the review checklist in the standard: claims labelled, captions present, safe areas, timing, no off-brand motion. Fix, then render the final.
6. **Deliver.** Provide:
   - The 16:9 master MP4.
   - Optional 1:1 and 9:16 cuts if asked.
   - The storyboard.
   - A one-paragraph script for whoever presents it.
   Say where the files are.

## Rules
- Real UI only. Never invent features that aren't designed. Mark concepts as "Concept".
- Captions always on: stakeholders watch muted.
- No stock music with vocals, and no voice clones of real people. Voice-over only if the user provides or approves it.

End with the work report from `context/standards/work-report.md` when this skill was run end to end (skip it for small tweaks).
