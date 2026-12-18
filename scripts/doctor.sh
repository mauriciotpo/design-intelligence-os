#!/usr/bin/env bash
# Checks, and with --fix installs, what a BCA skill needs on this computer.
# Meant to be run by the agent, not the designer (see context/standards/tool-setup.md).
#
# Usage: bash scripts/doctor.sh <pack> [--fix]
#   pack: video | core
# Output: one line per item ("ok", "missing" or "manual"), then
#   SKILL <name> <path to its SKILL.md>  for each installed external skill, so the
#   agent can read it right away without restarting the session,
#   and a last line: STATUS ready | STATUS missing <n> | STATUS manual <n>
set -uo pipefail

PACK="${1:-}"; FIX=0
[ "${2:-}" = "--fix" ] && FIX=1
case "$PACK" in video|core) ;; *) echo "Usage: $0 video|core [--fix]" >&2; exit 2 ;; esac

OS="$(uname -s)"
MISSING=0; MANUAL=0

skill_path() {
  local d
  for d in "$HOME/.claude/skills" "$HOME/.agents/skills" "$HOME/.codex/skills" "$HOME/.cursor/skills" "$HOME/.claude/plugins"; do
    [ -d "$d" ] || continue
    find -L "$d" -maxdepth 7 -path "*/$1/SKILL.md" 2>/dev/null | head -1
  done | head -1
}

node_major() { command -v node >/dev/null 2>&1 && node -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0; }
py_ok() { command -v python3 >/dev/null 2>&1 && python3 -c 'import sys; sys.exit(0 if sys.version_info >= (3,10) else 1)' 2>/dev/null; }

# Installs a system tool with the computer's package manager, when there is one
# that needs no administrator password (Homebrew on macOS, winget on Windows).
sys_install() { # $1 brew name, $2 winget id
  if [ "$OS" = "Darwin" ] && command -v brew >/dev/null 2>&1; then brew install "$1" >/dev/null 2>&1
  elif command -v winget >/dev/null 2>&1; then winget install -e --id "$2" --silent >/dev/null 2>&1
  else return 1; fi
}

check() { # $1 label, $2 test command, $3 fix command ("" = needs a person), $4 plain-language hint
  if eval "$2"; then echo "ok       $1"; return; fi
  if [ "$FIX" = 1 ] && [ -n "$3" ]; then
    echo "install  $1 ..."
    if eval "$3" && eval "$2"; then echo "ok       $1 (installed now)"; return; fi
  fi
  if [ -n "$3" ]; then MISSING=$((MISSING+1)); echo "missing  $1 — $4"
  else MANUAL=$((MANUAL+1)); echo "manual   $1 — $4"; fi
}

add_skills() { npx -y skills add "$@" -g -y >/dev/null 2>&1; }
# SYS_FIX is set when system tools can be installed without an administrator password.
SYS_FIX=""; SYS_HINT="install it with the system package manager (it asks for an administrator password), then re-check"
if [ "$OS" = "Darwin" ]; then
  if command -v brew >/dev/null 2>&1; then SYS_FIX=1; else SYS_HINT="install Homebrew first (brew.sh), then re-run with --fix"; fi
elif command -v winget >/dev/null 2>&1; then SYS_FIX=1; fi

if [ "$PACK" = video ]; then
  check "Node.js 22+" '[ "$(node_major)" -ge 22 ]' "${SYS_FIX:+sys_install node OpenJS.NodeJS}" "needed by the Cinetic kit; ${SYS_FIX:+run with --fix}${SYS_FIX:-$SYS_HINT}"
  check "FFmpeg" 'command -v ffmpeg >/dev/null 2>&1 && command -v ffprobe >/dev/null 2>&1' "${SYS_FIX:+sys_install ffmpeg Gyan.FFmpeg}" "turns frames into a video; ${SYS_FIX:+run with --fix}${SYS_FIX:-$SYS_HINT}"
  check "Python 3.10+" 'py_ok' "${SYS_FIX:+sys_install python Python.Python.3.12}" "runs Cinetic's review tools; ${SYS_FIX:+run with --fix}${SYS_FIX:-$SYS_HINT}"
  check "Cinetic review libraries" 'py_ok && python3 -c "import numpy, scipy, skia, uharfbuzz, cv2" 2>/dev/null' \
    'py_ok && { python3 -m pip install --user -q numpy scipy skia-python uharfbuzz opencv-python-headless 2>/dev/null || python3 -m pip install --user --break-system-packages -q numpy scipy skia-python uharfbuzz opencv-python-headless; }' "run with --fix"
  check "Cinetic Studio skill" '[ -n "$(skill_path cinetic-studio)" ]' 'add_skills Leonxlnx/cinetic' "run with --fix"
  check "Cinetic kit skill" '[ -n "$(skill_path cinetic)" ]' 'add_skills Leonxlnx/cinetic' "run with --fix"
  # HyperFrames is an optional engine: reported when present, never required.
  for s in cinetic-studio cinetic hyperframes; do p="$(skill_path "$s")"; [ -n "$p" ] && echo "SKILL $s $p"; done
fi

if [ "$PACK" = core ]; then
  check "Auto mode knows BCA's trusted places" 'node -e "const fs=require(\"fs\"),p=require(\"path\"),os=require(\"os\");const f=p.join(process.env.CLAUDE_CONFIG_DIR||p.join(os.homedir(),\".claude\"),\"settings.json\");const s=fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):{};process.exit(((s.autoMode||{}).environment||[]).some(e=>String(e).startsWith(\"Organization: BCA\"))?0:1)" 2>/dev/null' \
    'node "$(dirname "$0")/auto-mode.mjs" >/dev/null' "run with --fix"
  check "Figma skills" '[ -n "$(skill_path figma-use)" ]' \
    'if command -v claude >/dev/null 2>&1; then claude plugin install figma@claude-plugins-official >/dev/null 2>&1; else add_skills figma/mcp-server-guide; fi' "run with --fix; the Figma connector also needs a sign-in in the app"
  check "Jakub's interface skills" '[ -n "$(skill_path better-interface)" ]' 'add_skills jakubkrehel/skills' "run with --fix"
  check "Emil's design-engineering skills" '[ -n "$(skill_path apple-design)" ]' 'add_skills emilkowalski/skills' "run with --fix"
  check "Playwright CLI" 'command -v playwright-cli >/dev/null 2>&1' 'npm i -g @playwright/cli@latest >/dev/null 2>&1 && playwright-cli install --skills >/dev/null 2>&1' "run with --fix"
  check "Virtual office (Pixel Agents)" 'command -v pixel-agents >/dev/null 2>&1' 'npm i -g pixel-agents@latest >/dev/null 2>&1' "run with --fix"
  check "Impeccable" '[ -n "$(skill_path impeccable)$(skill_path critique)" ]' "" "in Claude Code type /plugin, open Discover and install Impeccable"
fi

if [ "$MANUAL" -gt 0 ]; then echo "STATUS manual $MANUAL"
elif [ "$MISSING" -gt 0 ]; then echo "STATUS missing $MISSING"
else echo "STATUS ready"; fi
