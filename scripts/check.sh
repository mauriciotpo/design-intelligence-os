#!/usr/bin/env bash
# Stop hook: before Claude says it is done, check the knowledge base when this session changed it.
# Exit 0 = fine, exit 2 = not done (stderr tells Claude what to fix). Gives up after 3 tries per session.
set -uo pipefail
cd "$(dirname "$0")/.." || exit 0
INPUT="$(cat || true)"
# Nothing changed in the repository: nothing to check.
[ -z "$(git status --porcelain -- . ':!dist' ':!node_modules' 2>/dev/null)" ] && exit 0

SESSION="$(printf '%s' "$INPUT" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{process.stdout.write(String(JSON.parse(s).session_id||"x"))}catch{process.stdout.write("x")}})' 2>/dev/null)"
COUNT_FILE="${TMPDIR:-/tmp}/bca-check-${SESSION:-x}"
TRIES=$(( $(cat "$COUNT_FILE" 2>/dev/null || echo 0) + 1 ))

OUT="$( { node scripts/validate.mjs && node --test scripts/validate.test.mjs; } 2>&1 )"
if [ $? -eq 0 ]; then rm -f "$COUNT_FILE"; exit 0; fi

if [ "$TRIES" -ge 3 ]; then
  rm -f "$COUNT_FILE"
  echo "check.sh: still failing after 3 tries. Stop and tell the user what is failing." >&2
  exit 0
fi
echo "$TRIES" > "$COUNT_FILE"
{ echo "The knowledge base checks fail (try $TRIES of 3). Fix this before finishing:"; printf '%s\n' "$OUT" | grep -E '✗|problem|not ok|Error' | head -15; } >&2
exit 2
