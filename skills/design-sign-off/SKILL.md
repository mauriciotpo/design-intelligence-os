---
name: design-sign-off
description: Write the BCA design sign-off post (the final approval by the design director, after the review meetings) (status, context and problem, goal and business value, KPIs and success criteria, before/after, user flow, links to the Figma file and the Epic) and track the approval. Use when a design is ready for approval, for "prepare the sign-off", "pedir sign off", "design sign-off", "aprovação do design", and inside ship-to-dev before the handover.
---

# Design sign-off

At BCA, **sign-off is the final design approval**: the design director has seen the design, agrees with it, and it goes to development. It comes **after** the design review meetings, not instead of them.

**Knowledge root**: the folder that contains `AGENTS.md` and `context/`. That is the repository root, or the plugin root when this skill was installed as a plugin. If you can't find it, ask the user for the path to their local clone of `design-intelligence-os`.

The format is the team's sign-off post: [references/sign-off-template.md](references/sign-off-template.md). Use it exactly, with the same emojis, headings and order. People recognise it at a glance in the channel.

**Deliver it with the handover.** The sign-off post is part of the delivery: write it in the same run as the handover (`ship-to-dev` or `figma-handoff` build), not as a later step. Link **After** and *Figma file* to that feature's own handover page or section, and **Before** to the As-Is frame. Write the post in English.

**One post per feature.** When a delivery covers several features (for example two components in one handover), write one complete post for each: its own context, goals, KPIs, before/after, flow and links pointing to that feature's own Figma page. Never merge features into one post.

## Inputs (ask once, with what you already found filled in)
- The PRD (01 overview, 02 goals and KPIs, 04 flow) or the initiative brief.
- The Figma handover file (`<Feature> | Source of truth (Q<n>)`).
- The Epic link, if the PO has provided one (it lives in Azure DevOps, which design doesn't use), and the Monday item.
- **Before**: a screenshot of the live page or the As-Is frame. **After**: the main new frame(s).

## Steps
0. **Before writing**: check that the feedback from the review meetings is resolved. Ask the designer for any open points and list them. If something is still open, say so: the post is not ready.
1. **Context & problem** (2–4 lines): what exists today, why it is a problem, and what we are doing about it. Reuse PRD 01 and keep it plain.
2. **Goal / business value**: 3–5 bullets from PRD 02 key goals.
3. **KPIs & success criteria**: PRD 02 metrics with targets. For migrations or redesigns without a numeric KPI, use verifiable criteria ("no regression of existing functionality", "Design System components applied consistently", "accessibility maintained or improved"). Never invent numbers.
4. **Before / after**: export the frames with Figma `get_screenshot` (2x). The Before comes from the live screenshot or As-Is frame in the source-of-truth file. If you can't attach images where the post goes, give the frame links and say so.
5. **User flow**: one line, `step → step → outcome`, using the PRD 04 flow-point names.
6. **Links**: the Figma file and Requirements (the Epic). Add the PRD link if it lives elsewhere.
7. Set the status to `🔁 Waiting Sign Off`. Deliver the post ready to paste. Don't post it yourself unless the user asks and a messaging tool is connected (and then only after a yes).
8. **When it's approved**:
   - change the status to `✅ Signed Off`;
   - set `signed_off: YYYY-MM-DD` in `initiatives/<id>/brief.md`;
   - add the "Signed off at <date>" label in the source-of-truth Figma file (after a yes);
   - link the post on the handover file's *Documentation → Sign off* block, and update the Monday item if the user asks;
   - then run `skills/sot-update` to propose the change to the master source of truth.
   - If changes were requested, set the status to `✏️ Changes requested`, list them, and loop back to `design-check`.

End with the work report from `context/standards/work-report.md` when this skill was run end to end (skip it for small tweaks).
