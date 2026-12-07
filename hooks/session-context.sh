#!/usr/bin/env bash
# Prints BCA design-intelligence context for Claude Code at session start.
root="${CLAUDE_PLUGIN_ROOT:-$(cd "$(dirname "$0")/.." && pwd)}"
cat <<TEXT
BCA design intelligence is installed for this session. Knowledge root: ${root}
- Product summary: ${root}/PRODUCT.md. Design system (SuperCharge tokens and rules): ${root}/DESIGN.md.
- The team works in dual-track agile. Designers describe moments, not skill names. The bca-design skill maps a request to a playbook: discovery (research, competitors, hypotheses with KPIs and a time-box), design-check and ship-to-dev (delivery: quality, handover, design-system reuse), verify-and-release (build on staging, shipped), and post-release (results against hypotheses, new ideas). Single jobs map to prd, hypothesis, research-study, ds-contribution, design-decision, benchmark, stakeholder-video, product-context, design-review, figma-handoff, design-qa and release-learning.
- Each opportunity lives in ${root}/initiatives/<id>/ with a brief.md that states its track, quarter, dates and feature flag.
- Subagents design-critic, accessibility-auditor, benchmark-researcher, handoff-builder and qa-inspector run independent checks in parallel. Each needs the knowledge root path above.
- The team standard: every playbook or end-to-end skill run finishes with the work report in ${root}/context/standards/work-report.md (skills used, steps and the standard behind each, outputs, assumptions, what needs a human, next moment).
- Quality is judged against three bars in ${root}/context/benchmarks/: Apple and Uber (quality), Amazon, eBay and Zillow (patterns), AUTO1 (competitor).
TEXT
