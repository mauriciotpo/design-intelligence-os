# 0006 — Cinetic leads the craft of every BCA video

- **Date**: 2026-12-16
- **Status**: Accepted
- **Decider(s)**: Design lead
- **Feature / journey**: All videos (`stakeholder-video`)

## Context
The first video standard fixed a 6-beat pitch structure (hook, problem, before, after, impact, ask) built around a proof of concept. BCA videos will cover many things: other features, releases, new concepts, research. A fixed structure does not fit them, and the standard said little about how good motion works.

## Options considered
1. Keep the BCA 6-beat standard and add more templates.
2. Adopt Cinetic (`Leonxlnx/cinetic`, MIT): Cinetic Studio directs and reviews any kind of film, and its Remotion kit supplies the motion library. Keep only what is specific to BCA.

## Decision
Option 2. Cinetic's rules take priority on craft (form, length, story, motion, sound, review). The BCA standard keeps only: real-or-labelled screens, safe example data, the brand from `DESIGN.md`, understood on mute, licensed sound with credits, and delivery. A short motion primer covers sessions without Cinetic.

## Consequences
- Every video is shaped by its purpose, with no fixed beats.
- Video makers install Cinetic (`scripts/install-toolkit.sh video`); its review tools need Python and FFmpeg.
- Third-party sounds and music need their credits checked before anything is published outside BCA.
