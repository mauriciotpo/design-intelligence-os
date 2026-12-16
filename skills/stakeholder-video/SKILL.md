---
name: stakeholder-video
description: Make any BCA video (a feature or flow demo, a release update, a concept or new idea, a research or data explainer, a pitch, a loop) with real motion design, music and BCA branding, directed by Cinetic Studio and checked against the BCA video standard. Use for "make a video", "demo video", "promo video", "concept video", "animate this flow", "motion", "explainer", "vídeo", "faz um vídeo", "vídeo conceitual", "vídeo para vender a ideia", "vídeo de demonstração", "animação".
---

# BCA video

Read [references/video-standard.md](references/video-standard.md) first. Cinetic leads the craft; the standard adds only what is specific to BCA. There is no fixed structure: the form comes from the purpose.

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

## Tools
- **Direction and review: Cinetic Studio** (`cinetic-studio`). Load it for every video. It decides the treatment, length, story, motion, sound and review, and works with any renderer. Install: `npx skills add Leonxlnx/cinetic --skill cinetic-studio`. Its review scripts need Python 3.10+ and FFmpeg.
- **Engine**, in this order:
  1. The **Cinetic Remotion kit** (`cinetic` skill, Node 22+): its library of motion, UI pieces, grounds and licensed sounds.
  2. **HyperFrames** (HTML/CSS + GSAP), useful for pulling frames straight from Figma (`/figma`) or a live page.
  3. Any renderer Cinetic Studio supports.
- **You set these up, not the designer.** The designer only asked for a video. Follow `context/standards/tool-setup.md` with the `video` pack: run `bash scripts/doctor.sh video`; if anything is missing, explain in one plain message what you'll install and why, ask once, then run it with `--fix`. Read the installed skills from the `SKILL` paths it prints; no restart needed.
- **If it can't be installed** (claude.ai chat, no package manager, or the designer says no): keep going with the storyboard, the assets list and the motion primer in the standard. Explain the next step in plain words, and stop before rendering.

## Steps
0. **Setup (silent when ready).** Run the doctor while you ask for the brief, so the tools install during the conversation.
1. **Brief.** Ask only what's missing, in one message:
   - the subject;
   - the audience;
   - the one thing they should take away;
   - what should happen next;
   - the length, if they have one in mind;
   - the source material (Figma, prototype, build, research, data).
   Anything not given follows Cinetic's defaults. If the designer has no idea for the concept yet, suggest looking at [Lowkey](https://lowkey.so/) (product launch videos) and offer two or three examples that fit.
2. **Storyboard first.** Follow Cinetic's brief, story, concept and beats, or fill [references/storyboard-template.md](references/storyboard-template.md). Show it and **wait for approval** before building. This is the cheapest place to change the story.
3. **Assets.**
   - UI: the exact Figma frames via the Figma MCP (`get_screenshot` at 2x), or the prototype or staging site captured with Playwright CLI.
   - Brand: from `DESIGN.md` and the SuperCharge *Logos* page.
   - Facts: from `PRODUCT.md`, the initiative or the user. Concepts are labelled.
4. **Build.** Work outside this repository (for example `~/bca-videos/YYYY-MM-<slug>/`). Follow Cinetic's build loop: hardest moments first, look at frames after every section.
5. **Review.** Run Cinetic's review, then the BCA checks in the standard. Fix, then render the final.
6. **Deliver.** The MP4, the editable source path, the storyboard, `CREDITS.md`, and a presenter script if someone will present it. Say where the files are.

End with the work report from `context/standards/work-report.md` when this skill was run end to end (skip it for small tweaks).
