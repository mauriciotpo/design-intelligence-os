# Evals

Small, repeatable tests that tell us whether a skill **triggers** when it should and **behaves** the way we expect. Run them after changing a skill or the model, and whenever someone reports "the AI ignored our process".

## How to run (manual, about 10 minutes per skill)
1. Start a **fresh** session in this repository.
2. Paste each prompt from `evals/<skill>.md` exactly as written.
3. Tick each expected behaviour. A case passes when every **Must** item is met.
4. For quality, run the same prompt once with the skill disabled (or in a folder without this repository) and compare. The skill should clearly win. Salesforce's design team uses this with/without comparison for its own design skills.
5. Record the date, tool, model and result in the table at the bottom of the file.

When a skill fails a case, fix the skill (usually its `description` for trigger failures, or its steps for behaviour failures), re-run, and include both in the PR.
