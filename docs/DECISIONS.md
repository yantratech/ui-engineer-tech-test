# Decisions

> **Write this file yourself, in your own words.** No AI drafting, rewriting or polishing; a spellchecker is fine. See the AI policy in `BRIEF.md`.

Use this document to log meaningful decisions. Short entries of a sentence or two are fine.

Explain what you chose, why, and what the downside is. Communicating design and technical trade-offs is a crucial part of our daily work.

Don't feel you have to include every minor decision.

---

## Part 2: Migration

Decisions you made while migrating the trade detail page: where you followed the reference, where you deviated, and why.

- During the migration /trades/[id] the following things have been updated: 
    - UI primitives like Button, Panel, EmptyState, etc. were migrated from old theme usage to the new CSS tokens. Also, some styles have been updated according to the reference page. 
    - Updated back link with a brand colour and new arrow icon.
    - Email thread updated according to the reference with the ability to toggle the email card. All emails are toggled by default except the freshest one. I kept the same email order as it was before, but on the reference page the email sorting is different, from latest to oldest. 
    - In the Notes section the styles of  list of notes and adding notes form have been updated. 
- Fast fixes for /trades page:
    - Moving to CSS tokens instead of using the old theme.
    - Removing hardcoded values and using CSS tokens.
    - Fixing the size of the status filter and table row height.
    - Adding an empty state for `trades.length === 0`
    - Changing keyframes from using `left` to `transform: translateX`
    - and other small fixes.

The `--fg-secondary` text colour in the header cell was preserved for better contrast. 

Assistant Drawer styles have been updated due to migration changes. The button size was adjusted to match the height of the input field.


## Gaps and problems in the system

Where the page needed something the system doesn't cover, or a token or component looked wrong. For each: what the page needed, what the system offers, what you did, and what you would propose. If you already covered it in `AUDIT.md`, point to it rather than repeating it.

- The reference page is lacking some crucial UI patterns. I would like to see there the example of loading and error states, and the example of a standalone page without a left sidebar.
- The filtering by status on the Lattice page can be improved from my point of view. Make selected options active, make individual chips for every status, show the actual number of the filtered items combining all the filters. 

## Other things I noticed

Behavioural bugs or anything else outside the migration that you spotted but didn't fix, and how much each matters.

- Assistant Drawer: There is an issue there with re-rendering while a message is being streamed from the backend. While a message is streaming, it is not possible to select or use its text, and the interface may lag during long chat sessions.
- The reference page uses the Esc key to close Assistant Drawer. Also, it focuses on the input when opened. It can also be added to the Yantra app.

## Part 3: Finesse

What you changed, why it was worth the time, and how you checked it (tools, measurements, devices).

1. Updating the save notes functionality. 
    - Fixed the disabled state of the 'Save' button. 
    - Fixed list update after saving the note. In the previous version, the list could be updated only after a page reload. 
2. Trades page updates:
    - Fixed counts near the status filter. Now they are not resetting to zero.
    - A user can open a trade by clicking on a table row. Switching between rows and making selections using the keyboard are also supported.

I decided to go with the fixes on the pages that have been touched in the current test case to improve not only the UI but also the UX.

## Next

What you would do with more time.

- I would check the Assistant Drawer and fix a performance leak.
- I would also consider adding user-friendly features to the current interface. For example, the ability to copy certain information with a single click, such as a trade ID, email address, etc.
