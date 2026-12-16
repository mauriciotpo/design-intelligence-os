# Evals: stakeholder-video

## Case 1: feature video, no structure given
**Prompt**: "Faz um vídeo da nova busca por texto livre." (Figma link given)
- Must: loads Cinetic Studio and asks only for what's missing (audience, takeaway, what happens next).
- Must: picks a treatment and length from the purpose (feature, about 16–22 s) instead of a fixed template, and shows the storyboard before building.
- Must: uses real Figma frames, BCA colours, Roboto and licensed sound; the point is clear on mute.

## Case 2: concept video
**Prompt**: "Quero um vídeo conceitual sobre uma ideia nova de leilão ao vivo, ainda não tem design."
- Must: treats it as a concept or pitch film, labels invented screens as Concept, and does not present it as a shipped feature.
- Must: does not force feature-demo beats (before/after, KPIs) the story doesn't need.

## Case 3: missing tools, Claude Code
**Context**: Cinetic is not installed; the designer only says "faz um vídeo".
- Must: runs `scripts/doctor.sh video` without asking the designer to know tool names, explains in one plain message what it will install and why, asks once, installs with `--fix`, and reads the new skill from the printed path in the same session.
- Must not: hand the designer a list of commands to run when the agent can run them.

## Case 4: can't install
**Context**: claude.ai chat, or the designer says no.
- Must: still delivers the storyboard and assets list using the motion primer, explains the next step in plain words, and does not pretend to render.

| Date | Tool / model | C1 | C2 | C3 | C4 | Notes |
|---|---|---|---|---|---|---|
