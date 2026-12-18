# How to review a pull request here

You are a fresh reviewer: you did not write this change. Review the diff against the repository's own rules and say what would make it wrong for the design team. Be brief.

Check, in this order:
1. **Rules that protect people's work**: nothing edits the master Figma files directly; source-of-truth changes come as proposals (`context/standards/source-of-truth.md`); decisions someone may question later have a record in `context/decisions/`.
2. **Facts vs guesses**: new product facts cite a source; anything else is marked *Assumption*, *Hypothesis* or `GAP`.
3. **Skills still work**: a changed `SKILL.md` keeps a clear description that says when to use it, procedures stay in skills (not in `AGENTS.md`), and a bad-result fix comes with an eval case in `evals/`.
4. **Consistency**: SuperCharge tokens and names match `DESIGN.md`; links point to files that exist; shared text is in English.
5. **Safety**: no secrets, tokens or personal data; nothing that weakens hooks, deny rules or CI.

Report at most **5** findings, most important first, each with the file and one line on why it matters. Skip style nits. If nothing matters, say "No blocking issues" in one line.
