#!/usr/bin/env bash
# SessionStart hook: opens the designer's virtual office (Pixel Agents, MIT, runs only on this
# computer) where they watch the team work and can talk to it (agents launched from the office
# start in this folder, as Morgan, in auto mode, with every BCA rule and lock). Starts the local server
# if it isn't running; opens the browser on the very first run only. Turn off with BCA_OFFICE=0.
[ "${BCA_OFFICE:-1}" = "0" ] && exit 0
command -v pixel-agents >/dev/null 2>&1 || exit 0
PORT="${BCA_OFFICE_PORT:-3100}"
URL="http://127.0.0.1:$PORT"

running() { curl -s -o /dev/null --max-time 1 "$URL/" 2>/dev/null; }

node "$(dirname "$0")/../office-cast.mjs" >/dev/null 2>&1 || true

if ! running; then
  nohup pixel-agents --host 127.0.0.1 --port "$PORT" >"${TMPDIR:-/tmp}/bca-office.log" 2>&1 &
  disown 2>/dev/null || true
  MARK="$HOME/.pixel-agents/.bca-opened"
  if [ ! -f "$MARK" ]; then
    (
      for _ in 1 2 3 4 5 6 7 8 9 10; do running && break; sleep 1; done
      TOKEN="$(cat "$HOME/.pixel-agents/standalone-token" 2>/dev/null)"
      LINK="$URL/${TOKEN:+?token=$TOKEN}"
      if command -v open >/dev/null 2>&1; then open "$LINK"
      elif command -v xdg-open >/dev/null 2>&1; then xdg-open "$LINK"
      elif command -v cmd.exe >/dev/null 2>&1; then cmd.exe /c start "" "$LINK"; fi
      mkdir -p "$HOME/.pixel-agents" && touch "$MARK"
    ) >/dev/null 2>&1 &
  fi
fi
echo "Virtual office (Pixel Agents) for this computer: $URL. If the designer asks where to watch their agents, point them there."
exit 0
