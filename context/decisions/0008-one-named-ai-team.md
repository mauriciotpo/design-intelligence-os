# 0008 — Every designer leads the same named AI team

- **Date**: 2026-12-18
- **Status**: Accepted
- **Decider(s)**: Design lead
- **Feature / journey**: How designers work with the AI

## Context
Designers work alone with their AI, often without a developer or PO at hand. Subagents had technical names, and in the virtual office every new chat looked different. That made it hard to know who was doing what.

## Decision
One team, defined in `context/standards/team.md` and `team.json`, the same for every designer:
- **The designer leads it.** Morgan, the Team lead, is the chat.
- **Three leads** report to Morgan and review their team's work before it reaches the designer: Harper (design), Wesley (product) and Drew (engineering).
- **Specialists:**
  - design: Quinn (UX, with accessibility), Skyler (UI), Ivy (research), Otto (DesignOps), Juno (motion);
  - product: Taylor (product owner), Uma (business analyst), Ellis (data analyst);
  - engineering: Gray (front-end), Rowan (back-end), Casey (QA).
- **Vance** (security) is always on.
- **Names** are neutral English names, chosen so they don't clash with colleagues.
- **Each person keeps fixed colours and initials**, so they can be recognised in the virtual office.
- **Humans keep the approvals:** the director's sign-off and the source-of-truth owner's merges.

## Consequences
- Designers can ask anyone by name, and Morgan routes the request through the right lead.
- Nobody reviews their own work.
- New subagents were added; `design-critic` and `accessibility-auditor` stay, as the checklists Harper and Quinn use.
- Next steps:
  - ship the cast and rooms as a Pixel Agents pack (done in [0009](0009-office-rooms-and-stand-ins.md));
  - show the team in the Workflow Explorer.
