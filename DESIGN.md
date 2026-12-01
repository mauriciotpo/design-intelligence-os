# Design context

## Use approved sources

SuperCharge Figma defines design intent. Storybook documents examples. Released package exports and types define what can run. Check Storybook and released exports first, then use an exact Figma node for gaps. Record component, variant, theme, platform, artifact revisions, owner and provenance. The [source inventory](sources/v1.json) records the current evidence and gaps. Its Button and Grid observations do not establish parity.

Reuse published components, tokens and layouts. Compose their verified parts when possible. A missing pattern goes into a contribution proposal with rationale, alternatives and owner. Keep design-only patterns distinct from code-ready mappings. The synthetic package uses its own tokens and component exports.

## Design and verification checklist

- **Layout** Match the approved grid, spacing, hierarchy, breakpoint behaviour and density. Compare the same content, state and viewport.
- **Interaction** Check normal completion, empty, loading, error, retries, focus return and duplicates where the business rules require them. Use keyboard and pointer where relevant.
- **Accessibility** Check names, semantics, focus, contrast, announcements, zoom and reflow. Run approved automation and manual checks. Record gaps such as screen-reader coverage.
- **Localization** Stress translated copy at narrow widths. Check wrapping, dates, currency, plurals and reading direction where relevant. Ask a fluent reviewer to verify meaning.
- **Handover** Record target, provenance, check results, adopted or deferred findings, QA limits, and open contributions. Keep optional critique separate from fidelity work.
