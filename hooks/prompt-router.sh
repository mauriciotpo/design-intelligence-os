#!/usr/bin/env bash
# Adds a one-line pointer to the bca-design skill when a prompt looks like design work.
prompt="$(cat)"
pattern='figma|design|desenh|layout|tela|screen|flow|fluxo|handoff|handover|entreg|dev |developer|prd|spec|prototip|prototyp|staging|release|lança|video|vídeo|stakeholder|diretoria|benchmark|auto1|research|pesquisa|hipótese|hypothes|kpi|concorr|competitor|discovery|ux|ui |acessib|accessib| qa|qa |review|revis'
if printf '%s' "$prompt" | grep -Eiq "$pattern"; then
  echo "This request looks like BCA design work. The bca-design skill identifies the moment (discovery, design-check, ship-to-dev, verify-and-release, post-release, or a single skill) and the work-report standard applies when it finishes."
fi
exit 0
