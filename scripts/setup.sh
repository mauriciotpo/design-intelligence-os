#!/usr/bin/env bash
# One-time (and re-runnable) setup for a BCA designer. No organisation account needed.
# Usage:  bash scripts/setup.sh [--with-toolkit] [--with-video]
# Run it again any time to update to the latest version.
set -euo pipefail

REPO_URL="${BCA_DI_REPO:-https://github.com/mauriciotpo/design-intelligence-os.git}"
DIR="${BCA_DI_DIR:-$HOME/bca-design-intelligence}"
WITH_TOOLKIT=0; WITH_VIDEO=0
for arg in "$@"; do
  case "$arg" in
    --with-toolkit) WITH_TOOLKIT=1 ;;
    --with-video) WITH_VIDEO=1 ;;
    *) echo "Unknown option: $arg" >&2; exit 1 ;;
  esac
done

echo "1/4 Getting the latest knowledge base into $DIR"
if [ -d "$DIR/.git" ]; then
  git -C "$DIR" pull --ff-only
else
  git clone "$REPO_URL" "$DIR"
fi
cd "$DIR"

echo "2/4 Claude Code"
if command -v claude >/dev/null 2>&1; then
  claude plugin marketplace add "$DIR" 2>/dev/null || claude plugin marketplace update bca-design || true
  claude plugin install bca-design-intelligence@bca-design || true
  echo "   Plugin installed from your local copy: skills, subagents and hooks. Updates arrive with every re-run of this script."
  node "$DIR/scripts/auto-mode.mjs" || true
else
  echo "   Claude Code not found. Skipping (install it from claude.com/code to get subagents and hooks)."
fi

echo "3/4 Single-skill bundle (claude.ai app, Codex, Cursor)"
node scripts/build-bundle.mjs
if command -v codex >/dev/null 2>&1 || [ -d "$HOME/.cursor" ]; then
  npx -y skills add "$DIR/dist/bca-design" -g --copy -y -a codex cursor || echo "   Could not install the bundle with npx skills. Copy dist/bca-design into your tool's skills folder." >&2
  codex_home="${CODEX_HOME:-$HOME/.codex}"
  if command -v codex >/dev/null 2>&1; then
    mkdir -p "$codex_home"
    touch "$codex_home/AGENTS.md"
    if ! grep -q "BEGIN bca-design" "$codex_home/AGENTS.md"; then
      cat >> "$codex_home/AGENTS.md" <<'BLOCK'

<!-- BEGIN bca-design -->
## BCA design work
For any design, research, discovery, UX, Figma, PRD, handoff, QA, post-release or stakeholder-video request, use the `bca-design` skill first. It finds the moment (discovery, design-check, ship-to-dev, verify-and-release, post-release) and runs the BCA playbook, then ends with the BCA work report.
<!-- END bca-design -->
BLOCK
      echo "   Added the bca-design pointer to $codex_home/AGENTS.md"
    fi
  fi
fi
echo "   For the Claude app (web or desktop chat): upload $DIR/dist/bca-design.zip in Customize → Skills."

echo "4/4 External toolkit"
if [ "$WITH_TOOLKIT" = 1 ]; then bash scripts/install-toolkit.sh core; fi
if [ "$WITH_VIDEO" = 1 ]; then bash scripts/install-toolkit.sh video; fi
[ "$WITH_TOOLKIT$WITH_VIDEO" = "00" ] && echo "   Skipped. Your agent installs these when a job needs them (or re-run with --with-toolkit / --with-video)."

echo
echo "Done. Restart Claude Code / Codex, then just describe what you're doing, e.g. \"I'm handing this over to dev: <Figma link>\"."
echo
echo "Recommended: your virtual office."
echo "   Your AI team (Morgan, the Team lead, and the specialists) has an office in your browser,"
echo "   where you see who is working and can talk to Morgan directly. To turn it on, open Claude Code"
echo "   in this folder and say: \"liga o meu escritório virtual\". It then opens by itself at"
echo "   http://127.0.0.1:3100 every time you start Claude Code here. More in TEAM-GUIDE.md."
