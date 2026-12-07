# Source of truth standard

The **master source of truth** is the Figma file [DA vs. Source of truth](https://www.figma.com/design/gtMkrU90f8M09uMAqyWrfV/DA---VS.--Source-of-truth?node-id=0-1). It shows the whole website and app end to end, one page per quarter. Designers never edit it directly. Their agents prepare **proposals**, and the **source-of-truth owner** (the design lead) reviews and merges them. That keeps one person accountable for what enters, and when.

## Master file conventions (observed in the Q2 page)
- **One page per quarter**, named `🏁 – Q<n> Roadmap – <DD-MM-YYYY>`. A new quarter page is created by duplicating the previous one. Only the owner does this.
- Each quarter page has **areas** (sections) laid out left to right in journey order:
  - Web logged out: Buy & sell, Post sale & services, Login.
  - Web logged in: Sales, Favourites, Search, Bid history, Account, MyBCA, Vendor.
  - App: Login, Sales, Favourites, Search, Account settings.
  - White label.
- Every **step** has a label block: the step name, an optional **NEW** or **REMOVED** badge, and a status line (`Signed off at <date>` and/or `Detailed design`). Screens sit below the label.
- A **screenshot = live page** (As-Is). A **design frame = a signed-off change** (To-Be for that quarter).
- Annotations for gaps use the existing red "MISSING …" text style.

## What a proposal contains
1. **Where**: quarter page → area → step (existing, or new and where it goes in the order).
2. **What**:
   - **ADD** a new step;
   - **UPDATE** a step's screens;
   - **REMOVE** a step (keep its screenshot, add the REMOVED badge);
   - **GO LIVE** (replace the design frames with live screenshots after release).
3. **Evidence**: sign-off post link and date (required for ADD and UPDATE), handover file frames (source of the instances), initiative id, and release date if known.
4. **Figma branch**: a branch of the master file named `SoT · <quarter> · <initiative-id>`, with the change built in it.
5. **Hub record**: `source-of-truth/proposals/<quarter>/<initiative-id>.md`, opened as a pull request to this repository.

## Rules
- No proposal without a design sign-off (the director's final approval), except GO LIVE and REMOVE of obsolete pages.
- Instances, not copies: frames placed in the master come from the feature's handover file, so later fixes stay traceable.
- One initiative per proposal, which makes it easy to accept, reject or revert.
- When two proposals touch the same step, the second one must say so and rebase on the first after it merges.
