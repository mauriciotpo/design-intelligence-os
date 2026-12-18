# Standard: the agent sets up its own tools

Designers ask for outcomes ("faz um vídeo", "revisa esse fluxo"). They should never need to know which skill, library or program a job needs. When a BCA skill depends on external tools, **the agent checks, installs and explains them itself**.

## The procedure

0. **At the start of a designer's first Claude Code session**, run `bash scripts/doctor.sh core` once: besides the core tools, it makes sure auto mode knows BCA's trusted places, so the designer never has to re-run setup. It also installs the virtual office (Pixel Agents). If it was not there yet, tell the designer in two plain lines: from the next start of Claude Code in this folder, an office opens in the browser at 127.0.0.1:3100, where they see the team work and can talk to Morgan directly (press + and pick *BCA Design Intelligence*).
1. **Check silently.** Before the first step that needs external tools, run `bash <knowledge root>/scripts/doctor.sh <pack>` (`video` or `core`; the skill says which). It prints one line per item and a final `STATUS`.
2. **`STATUS ready`**: say nothing about setup and carry on.
3. **Something missing**: tell the designer in one short, plain message, without jargon, what you will install and why, and ask once for the batch. For example:
   > Para fazer o vídeo preciso instalar 3 coisas no seu computador: o Cinetic (o diretor de vídeo), o FFmpeg (que transforma as imagens em vídeo) e umas bibliotecas de revisão. Leva uns minutos. Posso instalar?

   On a yes, run `bash scripts/doctor.sh <pack> --fix`. In auto mode this runs without extra prompts; if the designer is in manual mode and a prompt appears, tell them what it is in one line so they can approve it knowingly.
4. **Use the new skills straight away.** The doctor prints `SKILL <name> <path>` for each installed skill. Read that `SKILL.md` directly and follow it. No restart needed in this session. New skills appear by themselves in the next session.
5. **`manual` items** need the person (a sign-in, an app store, an administrator password). Give numbered, click-by-click steps in their language, one item at a time, and keep working on everything that doesn't depend on it.
6. **Never block.** While a tool is missing or the designer says no, keep going with the skill's fallback (for video: the storyboard, assets and motion primer). Say what was missing in the work report.

## Where the agent can't install
- **Claude app chat (web or desktop chat, no Code tab)**: nothing can be installed on the computer from there. Do the parts that work in chat (brief, storyboard, plan). Then explain in two lines that rendering needs Claude Code, and how to open it: the desktop app's Code tab, with this folder (`bash scripts/setup.sh` once).
- **No package manager** (macOS without Homebrew, Linux needing `sudo`): never type passwords for the designer. Give the one command or download link and wait.

## Rules
- Install for the current user only (global skills with `-g`, `pip --user`). Never write into this repository's `skills/` folder.
- Ask once per batch, never per package. Don't ask again for tools already installed.
- Only the packs listed in [TOOLKIT.md](../../TOOLKIT.md). Anything else needs the design lead's OK in a pull request first.
