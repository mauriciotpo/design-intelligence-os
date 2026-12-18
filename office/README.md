# The virtual office

What every designer's virtual office ([Pixel Agents](https://github.com/pixel-agents-hq/pixel-agents), MIT) looks like. `scripts/office-cast.mjs` installs it at the start of each Claude Code session. Why it works this way: [decision 0009](../context/decisions/0009-office-rooms-and-stand-ins.md).

| File | What it is |
|---|---|
| `cast.json` | Each team member's look: clothes that fit their role, in their team colour. Names come from [team.json](../context/standards/team.json). |
| `layout.json` | One open office with a zone per team: Product, Engineering, Design, Lead desk (Morgan and Vance) and the Lounge, each marked by a rug in the team colour, with a desk per person. |
| `stand-ins/` | An asset pack: one desk per person that shows them sitting there while the seat is free, and a plain PC once a real agent sits down. |
| `sprites/` | Each person's front-facing sprite, cut from the office's own preview. The stand-ins are built from these. |

## What the setup does, and what it leaves alone
- **Cast:** replaces only characters with a team name. Characters you made yourself stay.
- **Office layout:** replaces your layout only if it is still Pixel Agents' default or the BCA layout the setup wrote last time. If you changed it, it stays yours.
- **Stand-ins:** links the pack and maps the BCA folder to the Lead desk, unless you chose another room.
- The office reads new rooms and packs when it starts. On a running office, restart it or link the pack once in Settings → External assets.

## Change someone's look
1. Ask Morgan, for example "Morgan, give Gray a hoodie". Morgan changes the character through the Pixel Office MCP and checks the preview.
2. Save the look: copy the member's entry from `~/.pixel-agents/characters.json` into `cast.json` (without the `v` field).
3. Cut the new sprite from the preview image the MCP returned: `node scripts/office-stand-ins.mjs sprite <member-id> <preview.png>`.
4. Rebuild the stand-ins: `node scripts/office-stand-ins.mjs build`, then press Reload in Settings → External assets.
5. Run `npm test` and open a pull request.

## Add a team member
Add them to `team.json`. Until they have a look in `cast.json`, they wear a plain outfit in their team colour. Then follow the steps above, and give them a desk in `layout.json`: a front-facing chair on the row above a desk, with their `BCA_DESK_<ID>_FREE` piece on the desk, its top row two tiles above the chair.
