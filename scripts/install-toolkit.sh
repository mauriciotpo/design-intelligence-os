#!/usr/bin/env bash
# Install the curated external skill packs from TOOLKIT.md for the current user.
# Usage: scripts/install-toolkit.sh core [video] [optional]
# Installs globally (-g) on purpose: a project-scoped install run inside this
# repository would write third-party skills next to the BCA skills.
set -euo pipefail

if [ "$#" -eq 0 ]; then
  echo "Usage: $0 core [video] [optional]" >&2
  exit 1
fi

add() { echo "→ npx skills add $*"; npx -y skills add "$@" -g -y; }

for tier in "$@"; do
  case "$tier" in
    core)
      if command -v claude >/dev/null 2>&1; then
        echo "→ Figma plugin for Claude Code"
        claude plugin install figma@claude-plugins-official || echo "  Figma plugin install failed. Ask your Claude admin, or see TOOLKIT.md." >&2
      else
        add figma/mcp-server-guide
        echo "  Also add the Figma MCP server (https://mcp.figma.com/mcp) in your tool's MCP settings."
      fi
      add jakubkrehel/skills
      add emilkowalski/skills
      npm i -g @playwright/cli@latest && playwright-cli install --skills
      echo "  Impeccable: install from /plugin → Discover in Claude Code, or paste the setup prompt from impeccable.style."
      ;;
    video)
      add Leonxlnx/cinetic
      command -v python3 >/dev/null 2>&1 && python3 -m pip install --user -q numpy scipy skia-python uharfbuzz opencv-python-headless || echo "  Cinetic review tools need Python 3.10+: pip install numpy scipy skia-python uharfbuzz opencv-python-headless" >&2
      add heygen-com/hyperframes
      add greensock/gsap-skills
      command -v ffmpeg >/dev/null 2>&1 || echo "  FFmpeg not found. Install it (macOS: brew install ffmpeg) before rendering." >&2
      node -e 'process.exit(+process.versions.node.split(".")[0] >= 22 ? 0 : 1)' || echo "  Node.js 22+ is required by the Cinetic kit and HyperFrames." >&2
      ;;
    optional)
      add Leonxlnx/taste-skill --skill design-taste-frontend
      add vercel-labs/agent-skills --skill web-design-guidelines
      add anthropics/skills --skill frontend-design
      ;;
    *) echo "Unknown tier: $tier (use core, video or optional)" >&2; exit 1 ;;
  esac
done

echo "Done. Restart your agent session so it picks up the new skills."
